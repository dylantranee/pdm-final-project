package com.example.payrollbackend.model;

import jakarta.persistence.Embeddable;
import lombok.Data;
import java.io.Serializable;

@Embeddable
@Data
public class PayrollDeductionId implements Serializable {
	private Integer payrollID;
	private Integer deductionTypeID;

	public Integer getPayrollID() {
		return payrollID;
	}

	public void setPayrollID(Integer payrollID) {
		this.payrollID = payrollID;
	}

	public Integer getDeductionTypeID() {
		return deductionTypeID;
	}

	public void setDeductionTypeID(Integer deductionTypeID) {
		this.deductionTypeID = deductionTypeID;
	}
}
