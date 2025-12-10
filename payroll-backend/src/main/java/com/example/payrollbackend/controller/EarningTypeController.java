package com.example.payrollbackend.controller;

import com.example.payrollbackend.model.EarningType;
import com.example.payrollbackend.service.EarningTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/earning-types")
@CrossOrigin(origins = "http://localhost:5174")
public class EarningTypeController {

	@Autowired
	private EarningTypeService service;

	@GetMapping
	public List<EarningType> getAllEarningTypes() {
		return service.getAllEarningTypes();
	}

	@GetMapping("/{id}")
	public ResponseEntity<EarningType> getEarningTypeById(@PathVariable Integer id) {
		return service.getEarningTypeById(id)
				.map(ResponseEntity::ok)
				.orElse(ResponseEntity.notFound().build());
	}

	@PostMapping
	public EarningType createEarningType(@RequestBody EarningType earningType) {
		return service.saveEarningType(earningType);
	}

	@PutMapping("/{id}")
	public ResponseEntity<EarningType> updateEarningType(@PathVariable Integer id, @RequestBody EarningType earningType) {
		return service.getEarningTypeById(id)
				.map(existing -> {
					earningType.setEarningTypeID(id);
					return ResponseEntity.ok(service.saveEarningType(earningType));
				})
				.orElse(ResponseEntity.notFound().build());
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteEarningType(@PathVariable Integer id) {
		service.deleteEarningType(id);
		return ResponseEntity.ok().build();
	}
}
