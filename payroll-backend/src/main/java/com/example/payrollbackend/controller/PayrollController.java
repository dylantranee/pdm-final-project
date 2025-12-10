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
	public ResponseEntity<Integer> createPayroll(@RequestBody Payroll payroll) {
		Integer contractId = (payroll.getContract() != null) ? payroll.getContract().getContractID() : null;
		Integer periodId = (payroll.getPeriod() != null) ? payroll.getPeriod().getPeriodID() : null;

		if (contractId == null || periodId == null) {
			throw new RuntimeException("Contract ID and Period ID are required");
		}

		Payroll saved = payrollService.createPayroll(contractId, periodId, payroll.getGrossPay(),
				payroll.getTotalDeductions(), payroll.getNetPay());
		return ResponseEntity.ok(saved.getPayrollID());
	}

	@PutMapping("/{id}")
	public ResponseEntity<Payroll> updatePayroll(@PathVariable Integer id, @RequestBody Payroll payroll) {
		return payrollService.getPayrollById(id)
				.map(existing -> {
					payroll.setPayrollID(id);
					return ResponseEntity.ok(payrollService.savePayroll(payroll));
				})
				.orElse(ResponseEntity.notFound().build());
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deletePayroll(@PathVariable Integer id) {
		payrollService.deletePayroll(id);
		return ResponseEntity.ok().build();
	}

	@PostMapping("/{id}/process")
	public ResponseEntity<Void> processPayroll(@PathVariable Integer id) {
		payrollService.processPayroll(id);
		return ResponseEntity.ok().build();
	}
}
