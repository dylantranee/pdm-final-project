package com.example.payrollbackend.service;

import com.example.payrollbackend.model.Department;
import com.example.payrollbackend.repository.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DepartmentService {

	@Autowired
	private DepartmentRepository departmentRepository;

	public List<Department> getAllDepartments() {
		return departmentRepository.findAll();
	}

	public Optional<Department> getDepartmentById(String id) {
		return departmentRepository.findById(id);
	}

	public Department saveDepartment(Department department) {
		return departmentRepository.save(department);
	}

	public void deleteDepartment(String id) {
		departmentRepository.deleteById(id);
	}
}
