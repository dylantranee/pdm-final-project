package com.example.payrollbackend.repository;

import com.example.payrollbackend.model.EmploymentContract;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmploymentContractRepository extends JpaRepository<EmploymentContract, Integer> {
	long countByStatus(String status);
}
