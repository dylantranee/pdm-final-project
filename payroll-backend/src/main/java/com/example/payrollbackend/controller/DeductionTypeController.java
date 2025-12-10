package com.example.payrollbackend.controller;

import com.example.payrollbackend.model.DeductionType;
import com.example.payrollbackend.service.DeductionTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/deduction-types")
@CrossOrigin(origins = "http://localhost:5174")
public class DeductionTypeController {

	@Autowired
	private DeductionTypeService service;

	@GetMapping
	public List<DeductionType> getAllDeductionTypes() {
		return service.getAllDeductionTypes();
	}

	@GetMapping("/{id}")
	public ResponseEntity<DeductionType> getDeductionTypeById(@PathVariable Integer id) {
		return service.getDeductionTypeById(id)
				.map(ResponseEntity::ok)
				.orElse(ResponseEntity.notFound().build());
	}

	@PostMapping
	public DeductionType createDeductionType(@RequestBody DeductionType deductionType) {
		return service.saveDeductionType(deductionType);
	}

	@PutMapping("/{id}")
	public ResponseEntity<DeductionType> updateDeductionType(@PathVariable Integer id,
			@RequestBody DeductionType deductionType) {
		return service.getDeductionTypeById(id)
				.map(existing -> {
					deductionType.setDeductionTypeID(id);
					return ResponseEntity.ok(service.saveDeductionType(deductionType));
				})
				.orElse(ResponseEntity.notFound().build());
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteDeductionType(@PathVariable Integer id) {
		service.deleteDeductionType(id);
		return ResponseEntity.ok().build();
	}
}
