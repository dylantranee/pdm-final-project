package com.example.payrollbackend.controller;

import com.example.payrollbackend.dto.DashboardStatsDTO;
import com.example.payrollbackend.repository.EmployeeRepository;
import com.example.payrollbackend.repository.EmploymentContractRepository;
import com.example.payrollbackend.repository.PayrollRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

	@Autowired
	private EmployeeRepository employeeRepository;

	@Autowired
	private EmploymentContractRepository employmentContractRepository;

	@Autowired
	private PayrollRepository payrollRepository;

	@GetMapping("/stats")
	public DashboardStatsDTO getDashboardStats() {
		DashboardStatsDTO stats = new DashboardStatsDTO();

		// Total Employees
		stats.setTotalEmployees(employeeRepository.count());

		// Active Contracts
		stats.setActiveContracts(employmentContractRepository.countByStatus("Active"));

		// Pending Payrolls (Unprocessed)
		stats.setPendingPayrolls(payrollRepository.countByNetPayIsNull());

		return stats;
	}
}
