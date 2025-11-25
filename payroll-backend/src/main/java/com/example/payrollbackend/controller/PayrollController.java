package com.example.payrollbackend.controller;

import com.example.payrollbackend.model.Payroll;
import com.example.payrollbackend.service.PayrollService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payrolls")
@CrossOrigin(origins = "*")
public class PayrollController {

	@Autowired
	private PayrollService payrollService;

	@GetMapping
	public List<Payroll> getAllPayrolls() {
		return payrollService.getAllPayrolls();
	}

	@GetMapping("/{id}")
	public ResponseEntity<Payroll> getPayrollById(@PathVariable Integer id) {
		return payrollService.getPayrollById(id)
				.map(ResponseEntity::ok)
				.orElse(ResponseEntity.notFound().build());
	}

	@PostMapping
	public Payroll createPayroll(@RequestBody Payroll payroll) {
		return payrollService.savePayroll(payroll);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deletePayroll(@PathVariable Integer id) {
		payrollService.deletePayroll(id);
		return ResponseEntity.ok().build();
	}

	@PostMapping("/{id}/process")
	public ResponseEntity<Payroll> processPayroll(@PathVariable Integer id) {
		return ResponseEntity.ok(payrollService.processPayroll(id));
	}
}
