package com.example.payrollbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.math.BigDecimal;

@Entity
@Data
@Table(name = "EMPLOYMENT_CONTRACT")
public class EmploymentContract {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "contractID")
	private Integer contractID;

	@Column(name = "jobTitle")
	private String jobTitle;
	@Column(name = "baseSalary")
	private BigDecimal baseSalary;
	@Column(name = "payBasis")
	private String payBasis; // e.g., Hourly, Monthly
	@Column(name = "startDate")
	private LocalDate startDate;
	@Column(name = "endDate")
	private LocalDate endDate;
	@Column(name = "status")
	private String status; // e.g., Active, Terminated

	@ManyToOne
	@JoinColumn(name = "employeeID")
	private Employee employee;

	public Integer getContractID() {
		return contractID;
	}

	public void setContractID(Integer contractID) {
		this.contractID = contractID;
	}

	public String getJobTitle() {
		return jobTitle;
	}

	public void setJobTitle(String jobTitle) {
		this.jobTitle = jobTitle;
	}

	public BigDecimal getBaseSalary() {
		return baseSalary;
	}

	public void setBaseSalary(BigDecimal baseSalary) {
		this.baseSalary = baseSalary;
	}

	public String getPayBasis() {
		return payBasis;
	}

	public void setPayBasis(String payBasis) {
		this.payBasis = payBasis;
	}

	public LocalDate getStartDate() {
		return startDate;
	}

	public void setStartDate(LocalDate startDate) {
		this.startDate = startDate;
	}

	public LocalDate getEndDate() {
		return endDate;
	}

	public void setEndDate(LocalDate endDate) {
		this.endDate = endDate;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public Employee getEmployee() {
		return employee;
	}

	public void setEmployee(Employee employee) {
		this.employee = employee;
	}
}
