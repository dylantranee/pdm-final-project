package com.example.payrollbackend.repository;

import com.example.payrollbackend.model.PayrollDeduction;
import com.example.payrollbackend.model.PayrollDeductionId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PayrollDeductionRepository extends JpaRepository<PayrollDeduction, PayrollDeductionId> {
	List<PayrollDeduction> findByIdPayrollID(Integer payrollID);
}
