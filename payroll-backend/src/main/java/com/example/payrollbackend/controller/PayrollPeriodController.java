package com.example.payrollbackend.controller;

import com.example.payrollbackend.model.PayrollPeriod;
import com.example.payrollbackend.service.PayrollPeriodService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/periods")
@CrossOrigin(origins = "http://localhost:5174")
public class PayrollPeriodController {

	@Autowired
	private PayrollPeriodService service;

	@GetMapping
	public List<PayrollPeriod> getAllPeriods() {
		return service.getAllPeriods();
	}

	@GetMapping("/{id}")
	public ResponseEntity<PayrollPeriod> getPeriodById(@PathVariable Integer id) {
		return service.getPeriodById(id)
				.map(ResponseEntity::ok)
				.orElse(ResponseEntity.notFound().build());
	}

	@PostMapping
	public PayrollPeriod createPeriod(@RequestBody PayrollPeriod period) {
		return service.savePeriod(period);
	}

	@PutMapping("/{id}")
	public ResponseEntity<PayrollPeriod> updatePeriod(@PathVariable Integer id, @RequestBody PayrollPeriod period) {
		return service.getPeriodById(id)
				.map(existing -> {
					period.setPeriodID(id);
					return ResponseEntity.ok(service.savePeriod(period));
				})
				.orElse(ResponseEntity.notFound().build());
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deletePeriod(@PathVariable Integer id) {
		service.deletePeriod(id);
		return ResponseEntity.ok().build();
	}
}
