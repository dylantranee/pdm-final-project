package com.example.payrollbackend.repository;

import com.example.payrollbackend.model.EarningType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EarningTypeRepository extends JpaRepository<EarningType, Integer> {
	Optional<EarningType> findByEarningName(String earningName);
}
