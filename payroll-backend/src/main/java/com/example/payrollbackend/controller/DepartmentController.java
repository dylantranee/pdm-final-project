package com.example.payrollbackend.controller;

import com.example.payrollbackend.model.Department;
import com.example.payrollbackend.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = "*")
public class DepartmentController {

	@Autowired
	private DepartmentService departmentService;

	@GetMapping
	public List<Department> getAllDepartments() {
		return departmentService.getAllDepartments();
	}

	@GetMapping("/{id}")
	public ResponseEntity<Department> getDepartmentById(@PathVariable String id) {
		return departmentService.getDepartmentById(id)
				.map(ResponseEntity::ok)
				.orElse(ResponseEntity.notFound().build());
	}

	@PostMapping
	public Department createDepartment(@RequestBody Department department) {
		return departmentService.saveDepartment(department);
	}

	@PutMapping("/{id}")
	public ResponseEntity<Department> updateDepartment(@PathVariable String id, @RequestBody Department department) {
		return departmentService.getDepartmentById(id)
				.map(existing -> {
					department.setDepartmentID(id);
					return ResponseEntity.ok(departmentService.saveDepartment(department));
				})
				.orElse(ResponseEntity.notFound().build());
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteDepartment(@PathVariable String id) {
		departmentService.deleteDepartment(id);
		return ResponseEntity.ok().build();
	}
}
