package com.example.payrollbackend.service;

import com.example.payrollbackend.model.PayrollPeriod;
import com.example.payrollbackend.repository.PayrollPeriodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PayrollPeriodService {

	@Autowired
	private PayrollPeriodRepository repository;

	public List<PayrollPeriod> getAllPeriods() {
		return repository.findAll();
	}

	public Optional<PayrollPeriod> getPeriodById(Integer id) {
		return repository.findById(id);
	}

	public PayrollPeriod savePeriod(PayrollPeriod period) {
		return repository.save(period);
	}

	public void deletePeriod(Integer id) {
		repository.deleteById(id);
	}
}
