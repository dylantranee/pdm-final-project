package com.example.payrollbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Entity
@Data
@Table(name = "PAYROLL_EARNING")
public class PayrollEarning {
	@EmbeddedId
	private PayrollEarningId id;

	@ManyToOne
	@MapsId("payrollID")
	@JoinColumn(name = "payrollID")
	private Payroll payroll;

	@ManyToOne
	@MapsId("earningTypeID")
	@JoinColumn(name = "earningTypeID")
	private EarningType earningType;

	@Column(name = "lineNumber")
	private Integer lineNumber;
	@Column(name = "amount")
	private BigDecimal amount;

	public PayrollEarningId getId() {
		return id;
	}

	public void setId(PayrollEarningId id) {
		this.id = id;
	}

	public Payroll getPayroll() {
		return payroll;
	}

	public void setPayroll(Payroll payroll) {
		this.payroll = payroll;
	}

	public EarningType getEarningType() {
		return earningType;
	}

	public void setEarningType(EarningType earningType) {
		this.earningType = earningType;
	}

	public Integer getLineNumber() {
		return lineNumber;
	}

	public void setLineNumber(Integer lineNumber) {
		this.lineNumber = lineNumber;
	}

	public BigDecimal getAmount() {
		return amount;
	}

	public void setAmount(BigDecimal amount) {
		this.amount = amount;
	}
}
