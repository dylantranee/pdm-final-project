package com.example.payrollbackend.repository;

import com.example.payrollbackend.model.PayrollEarning;
import com.example.payrollbackend.model.PayrollEarningId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PayrollEarningRepository extends JpaRepository<PayrollEarning, PayrollEarningId> {
	List<PayrollEarning> findByIdPayrollID(Integer payrollID);
}
