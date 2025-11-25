package com.example.payrollbackend.service;

import com.example.payrollbackend.model.DeductionType;
import com.example.payrollbackend.repository.DeductionTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DeductionTypeService {

	@Autowired
	private DeductionTypeRepository repository;

	public List<DeductionType> getAllDeductionTypes() {
		return repository.findAll();
	}

	public Optional<DeductionType> getDeductionTypeById(Integer id) {
		return repository.findById(id);
	}

	public DeductionType saveDeductionType(DeductionType deductionType) {
		return repository.save(deductionType);
	}

	public void deleteDeductionType(Integer id) {
		repository.deleteById(id);
	}
}
