package com.example.payrollbackend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "PAYROLL")
public class Payroll {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "payrollID")
	private Integer payrollID;

	@ManyToOne
	@JoinColumn(name = "contractID")
	private EmploymentContract contract;

	@ManyToOne
	@JoinColumn(name = "periodID")
	private PayrollPeriod period;

	public Integer getPayrollID() {
		return payrollID;
	}

	public void setPayrollID(Integer payrollID) {
		this.payrollID = payrollID;
	}

	public EmploymentContract getContract() {
		return contract;
	}

	public void setContract(EmploymentContract contract) {
		this.contract = contract;
	}

	public PayrollPeriod getPeriod() {
		return period;
	}

	public void setPeriod(PayrollPeriod period) {
		this.period = period;
	}
}
