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
			PayrollEarningId earningId = new PayrollEarningId();
			earningId.setPayrollID(payrollId);
			earningId.setEarningTypeID(1); // Assuming 1 is Base Salary
			earning.setId(earningId);
			earning.setPayroll(payroll);
			// Fetch and set EarningType
			EarningType earningType = earningTypeRepository.findById(1)
					.orElseThrow(() -> new RuntimeException("EarningType 1 not found"));
			earning.setEarningType(earningType);

			BigDecimal amount = BigDecimal.ZERO;
			String payBasis = payroll.getContract().getPayBasis();
			BigDecimal baseSalary = payroll.getContract().getBaseSalary();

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
			PayrollDeductionId deductionId = new PayrollDeductionId();
			deductionId.setPayrollID(payrollId);
			deductionId.setDeductionTypeID(1); // Assuming 1 is Tax
			deduction.setId(deductionId);
			deduction.setPayroll(payroll);
			// Fetch and set DeductionType
			DeductionType deductionType = deductionTypeRepository.findById(1)
					.orElseThrow(() -> new RuntimeException("DeductionType 1 not found"));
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
}
