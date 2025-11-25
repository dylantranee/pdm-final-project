package com.example.payrollbackend.repository;

import com.example.payrollbackend.model.DeductionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DeductionTypeRepository extends JpaRepository<DeductionType, Integer> {
}
