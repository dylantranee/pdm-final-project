package com.example.payrollbackend.service;

import com.example.payrollbackend.model.*;
import com.example.payrollbackend.repository.PayrollDeductionRepository;
import com.example.payrollbackend.repository.PayrollEarningRepository;
import com.example.payrollbackend.repository.PayrollRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.Optional;

@Service
public class PayrollService {

	@Autowired
	private PayrollRepository payrollRepository;
	@Autowired
	private PayrollEarningRepository payrollEarningRepository;
	@Autowired
	private PayrollDeductionRepository payrollDeductionRepository;

	@Autowired
	private com.example.payrollbackend.repository.EarningTypeRepository earningTypeRepository;
	@Autowired
	private com.example.payrollbackend.repository.DeductionTypeRepository deductionTypeRepository;
	@Autowired
	private com.example.payrollbackend.repository.EmploymentContractRepository contractRepository;
	@Autowired
	private com.example.payrollbackend.repository.PayrollPeriodRepository periodRepository;

	public List<Payroll> getAllPayrolls() {
		return payrollRepository.findAll();
	}

	public Optional<Payroll> getPayrollById(Integer id) {
		return payrollRepository.findById(id);
	}

	public Payroll savePayroll(Payroll payroll) {
		return payrollRepository.save(payroll);
	}

	public void deletePayroll(Integer id) {
		payrollRepository.deleteById(id);
	}

	@Transactional
	public Payroll processPayroll(Integer payrollId) {
		try {
			System.out.println("Processing payroll for ID: " + payrollId);
			Payroll payroll = payrollRepository.findById(payrollId)
					.orElseThrow(() -> new RuntimeException("Payroll not found"));

			// Delete existing earnings and deductions for this payroll to ensure
			// idempotency
			List<PayrollEarning> existingEarnings = payrollEarningRepository.findByIdPayrollID(payrollId);
			if (!existingEarnings.isEmpty()) {
				payrollEarningRepository.deleteAll(existingEarnings);
				System.out.println("Deleted " + existingEarnings.size() + " existing earnings");
			}

			List<PayrollDeduction> existingDeductions = payrollDeductionRepository.findByIdPayrollID(payrollId);
			if (!existingDeductions.isEmpty()) {
				payrollDeductionRepository.deleteAll(existingDeductions);
				System.out.println("Deleted " + existingDeductions.size() + " existing deductions");
			}

			// 2. Add Base Salary Earning
			PayrollEarning earning = new PayrollEarning();

			// Fetch and set EarningType by Name ("Base Salary")
			EarningType earningType = earningTypeRepository.findByEarningName("Base Salary")
					.orElseThrow(
							() -> new RuntimeException("EarningType 'Base Salary' not found. Please ensure it exists in settings."));

			PayrollEarningId earningId = new PayrollEarningId();
			earningId.setPayrollID(payrollId);
			earningId.setEarningTypeID(earningType.getEarningTypeID());
			earning.setId(earningId);
			earning.setPayroll(payroll);
			earning.setEarningType(earningType);

			BigDecimal amount = BigDecimal.ZERO;

			// Safety check for Contract
			if (payroll.getContract() == null) {
				throw new RuntimeException("No contract found for this employee/payroll. Cannot calculate base salary.");
			}

			String payBasis = payroll.getContract().getPayBasis();
			BigDecimal baseSalary = payroll.getContract().getBaseSalary();

			if (baseSalary == null) {
				baseSalary = BigDecimal.ZERO; // Or throw error
			}

			if ("Annual".equalsIgnoreCase(payBasis)) {
				amount = baseSalary.divide(new BigDecimal(12), 2, RoundingMode.HALF_UP);
			} else if ("Monthly".equalsIgnoreCase(payBasis)) {
				amount = baseSalary;
			} else if ("Hourly".equalsIgnoreCase(payBasis)) {
				// Assuming 160 hours per month for now
				amount = baseSalary.multiply(new BigDecimal(160));
			} else if ("Daily".equalsIgnoreCase(payBasis)) {
				// Assuming 20 days per month for now
				amount = baseSalary.multiply(new BigDecimal(20));
			} else {
				// Default fallback
				amount = baseSalary;
			}

			earning.setAmount(amount);
			earning.setLineNumber(1);
			payrollEarningRepository.save(earning);
			System.out.println("Saved earning: " + earning.getAmount() + " (Basis: " + payBasis + ")");

			// 3. Add Tax Deduction (Flat 10%)
			PayrollDeduction deduction = new PayrollDeduction();

			// Fetch and set DeductionType by Name ("Tax")
			DeductionType deductionType = deductionTypeRepository.findByDeductionName("Tax")
					.orElseThrow(
							() -> new RuntimeException("DeductionType 'Tax' not found. Please ensure it exists in settings."));

			PayrollDeductionId deductionId = new PayrollDeductionId();
			deductionId.setPayrollID(payrollId);
			deductionId.setDeductionTypeID(deductionType.getDeductionTypeID());
			deduction.setId(deductionId);
			deduction.setPayroll(payroll);
			deduction.setDeductionType(deductionType);

			deduction.setAmount(earning.getAmount().multiply(new BigDecimal("0.10")));
			deduction.setLineNumber(1);
			payrollDeductionRepository.save(deduction);
			System.out.println("Saved deduction: " + deduction.getAmount());

			// Calculate totals and save
			calculateAndSaveTotals(payroll);
			payrollRepository.flush(); // Force flush to catch commit errors
			return payroll;
		} catch (Exception e) {
			e.printStackTrace();
			throw new RuntimeException("Error processing payroll: " + e.getMessage());
		}
	}

	private void calculateAndSaveTotals(Payroll payroll) {
		List<PayrollEarning> earnings = payrollEarningRepository.findByIdPayrollID(payroll.getPayrollID());
		List<PayrollDeduction> deductions = payrollDeductionRepository.findByIdPayrollID(payroll.getPayrollID());

		System.out.println("Calculating totals for payroll " + payroll.getPayrollID());

		BigDecimal gross = earnings.stream()
				.map(PayrollEarning::getAmount)
				.reduce(BigDecimal.ZERO, BigDecimal::add);

		BigDecimal totalDed = deductions.stream()
				.map(PayrollDeduction::getAmount)
				.reduce(BigDecimal.ZERO, BigDecimal::add);

		payroll.setGrossPay(gross);
		payroll.setTotalDeductions(totalDed);
		payroll.setNetPay(gross.subtract(totalDed));

		payrollRepository.save(payroll);
		System.out.println("Saved totals - Gross: " + gross + ", Net: " + payroll.getNetPay());
	}

	@Transactional
	public Payroll createPayroll(Integer contractId, Integer periodId, BigDecimal grossPay, BigDecimal totalDeductions,
			BigDecimal netPay) {
		try {
			EmploymentContract contract = contractRepository.findById(contractId)
					.orElseThrow(() -> new RuntimeException("Contract not found"));
			PayrollPeriod period = periodRepository.findById(periodId)
					.orElseThrow(() -> new RuntimeException("Period not found"));

			Payroll payroll = new Payroll();
			payroll.setContract(contract);
			payroll.setPeriod(period);
			payroll.setGrossPay(grossPay != null ? grossPay : BigDecimal.ZERO);
			payroll.setTotalDeductions(totalDeductions != null ? totalDeductions : BigDecimal.ZERO);
			payroll.setNetPay(netPay != null ? netPay : BigDecimal.ZERO);

			// Set default status if needed
			payroll.setStatus("Draft");

			return payrollRepository.save(payroll);
		} catch (Exception e) {
			e.printStackTrace();
			throw new RuntimeException("Error creating payroll: " + e.getMessage());
		}
	}
}
