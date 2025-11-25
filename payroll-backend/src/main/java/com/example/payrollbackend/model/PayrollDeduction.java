package com.example.payrollbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Entity
@Data
@Table(name = "PAYROLL_DEDUCTION")
public class PayrollDeduction {
	@EmbeddedId
	private PayrollDeductionId id;

	@ManyToOne
	@MapsId("payrollID")
	@JoinColumn(name = "payrollID")
	private Payroll payroll;

	@ManyToOne
	@MapsId("deductionTypeID")
	@JoinColumn(name = "deductionTypeID")
	private DeductionType deductionType;

	@Column(name = "lineNumber")
	private Integer lineNumber;
	@Column(name = "amount")
	private BigDecimal amount;

	public PayrollDeductionId getId() {
		return id;
	}

	public void setId(PayrollDeductionId id) {
		this.id = id;
	}

	public Payroll getPayroll() {
		return payroll;
	}

	public void setPayroll(Payroll payroll) {
		this.payroll = payroll;
	}

	public DeductionType getDeductionType() {
		return deductionType;
	}

	public void setDeductionType(DeductionType deductionType) {
		this.deductionType = deductionType;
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
