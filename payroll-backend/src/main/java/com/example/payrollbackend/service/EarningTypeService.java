package com.example.payrollbackend.service;

import com.example.payrollbackend.model.EarningType;
import com.example.payrollbackend.repository.EarningTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EarningTypeService {

	@Autowired
	private EarningTypeRepository repository;

	public List<EarningType> getAllEarningTypes() {
		return repository.findAll();
	}

	public Optional<EarningType> getEarningTypeById(Integer id) {
		return repository.findById(id);
	}

	public EarningType saveEarningType(EarningType earningType) {
		return repository.save(earningType);
	}

	public void deleteEarningType(Integer id) {
		repository.deleteById(id);
	}
}
