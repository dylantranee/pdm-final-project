package com.example.payrollbackend.controller;

import com.example.payrollbackend.model.EmploymentContract;
import com.example.payrollbackend.service.EmploymentContractService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contracts")
@CrossOrigin(origins = "http://localhost:5174")
public class EmploymentContractController {

	@Autowired
	private EmploymentContractService service;

	@GetMapping
	public List<EmploymentContract> getAllContracts() {
		return service.getAllContracts();
	}

	@GetMapping("/{id}")
	public ResponseEntity<EmploymentContract> getContractById(@PathVariable Integer id) {
		return service.getContractById(id)
				.map(ResponseEntity::ok)
				.orElse(ResponseEntity.notFound().build());
	}

	@PostMapping
	public EmploymentContract createContract(@RequestBody EmploymentContract contract) {
		return service.saveContract(contract);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteContract(@PathVariable Integer id) {
		service.deleteContract(id);
		return ResponseEntity.ok().build();
	}
}
