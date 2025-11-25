package com.example.payrollbackend.service;

import com.example.payrollbackend.model.Payroll;
import com.example.payrollbackend.repository.PayrollRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PayrollService {

	@Autowired
	private PayrollRepository payrollRepository;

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
}
