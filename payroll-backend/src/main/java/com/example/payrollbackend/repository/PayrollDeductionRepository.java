package com.example.payrollbackend.repository;

import com.example.payrollbackend.model.PayrollDeduction;
import com.example.payrollbackend.model.PayrollDeductionId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PayrollDeductionRepository extends JpaRepository<PayrollDeduction, PayrollDeductionId> {
}
