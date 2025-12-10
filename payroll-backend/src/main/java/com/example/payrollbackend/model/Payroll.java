package com.example.payrollbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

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

	@Column(name = "grossPay")
	private BigDecimal grossPay;

	@Column(name = "totalDeductions")
	private BigDecimal totalDeductions;

	@Column(name = "netPay")
	private BigDecimal netPay;

	@Column(name = "status")
	private String status;

	public BigDecimal getGrossPay() {
		return grossPay;
	}

	public void setGrossPay(BigDecimal grossPay) {
		this.grossPay = grossPay;
	}

	public BigDecimal getTotalDeductions() {
		return totalDeductions;
	}

	public void setTotalDeductions(BigDecimal totalDeductions) {
		this.totalDeductions = totalDeductions;
	}

	public BigDecimal getNetPay() {
		return netPay;
	}

	public void setNetPay(BigDecimal netPay) {
		this.netPay = netPay;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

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
