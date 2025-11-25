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

	@Override
	public boolean equals(Object o) {
		if (this == o)
			return true;
		if (o == null || getClass() != o.getClass())
			return false;
		PayrollDeductionId that = (PayrollDeductionId) o;
		return payrollID.equals(that.payrollID) && deductionTypeID.equals(that.deductionTypeID);
	}

	@Override
	public int hashCode() {
		return java.util.Objects.hash(payrollID, deductionTypeID);
	}
}
