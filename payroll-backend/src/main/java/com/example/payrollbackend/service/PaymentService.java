package com.example.payrollbackend.service;

import com.example.payrollbackend.model.Payment;
import com.example.payrollbackend.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {

	@Autowired
	private PaymentRepository repository;

	public List<Payment> getAllPayments() {
		return repository.findAll();
	}

	public Optional<Payment> getPaymentById(Integer id) {
		return repository.findById(id);
	}

	public Payment savePayment(Payment payment) {
		return repository.save(payment);
	}

	public void deletePayment(Integer id) {
		repository.deleteById(id);
	}
}
