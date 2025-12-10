package com.example.payrollbackend.repository;

import com.example.payrollbackend.model.Payroll;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PayrollRepository extends JpaRepository<Payroll, Integer> {
	long countByNetPayIsNull();
}
