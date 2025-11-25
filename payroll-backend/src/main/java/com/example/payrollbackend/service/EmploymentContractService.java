package com.example.payrollbackend.service;

import com.example.payrollbackend.model.EmploymentContract;
import com.example.payrollbackend.repository.EmploymentContractRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmploymentContractService {

	@Autowired
	private EmploymentContractRepository repository;

	public List<EmploymentContract> getAllContracts() {
		return repository.findAll();
	}

	public Optional<EmploymentContract> getContractById(Integer id) {
		return repository.findById(id);
	}

	public EmploymentContract saveContract(EmploymentContract contract) {
		return repository.save(contract);
	}

	public void deleteContract(Integer id) {
		repository.deleteById(id);
	}
}
