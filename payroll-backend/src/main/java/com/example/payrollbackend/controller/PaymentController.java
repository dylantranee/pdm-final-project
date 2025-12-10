package com.example.payrollbackend.controller;

import com.example.payrollbackend.model.Payment;
import com.example.payrollbackend.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "http://localhost:5174")
public class PaymentController {

	@Autowired
	private PaymentService service;

	@GetMapping
	public List<Payment> getAllPayments() {
		return service.getAllPayments();
	}

	@GetMapping("/{id}")
	public ResponseEntity<Payment> getPaymentById(@PathVariable Integer id) {
		return service.getPaymentById(id)
				.map(ResponseEntity::ok)
				.orElse(ResponseEntity.notFound().build());
	}

	@PostMapping
	public Payment createPayment(@RequestBody Payment payment) {
		return service.savePayment(payment);
	}

	@PutMapping("/{id}")
	public ResponseEntity<Payment> updatePayment(@PathVariable Integer id, @RequestBody Payment payment) {
		return service.getPaymentById(id)
				.map(existing -> {
					payment.setPaymentID(id);
					return ResponseEntity.ok(service.savePayment(payment));
				})
				.orElse(ResponseEntity.notFound().build());
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deletePayment(@PathVariable Integer id) {
		service.deletePayment(id);
		return ResponseEntity.ok().build();
	}
}
