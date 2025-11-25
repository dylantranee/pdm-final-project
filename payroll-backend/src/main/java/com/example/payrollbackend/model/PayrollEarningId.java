package com.example.payrollbackend.model;

import jakarta.persistence.Embeddable;
import lombok.Data;
import java.io.Serializable;

@Embeddable
@Data
public class PayrollEarningId implements Serializable {
	private Integer payrollID;
	private Integer earningTypeID;

	public Integer getPayrollID() {
		return payrollID;
	}

	public void setPayrollID(Integer payrollID) {
		this.payrollID = payrollID;
	}

	public Integer getEarningTypeID() {
		return earningTypeID;
	}

	public void setEarningTypeID(Integer earningTypeID) {
		this.earningTypeID = earningTypeID;
	}
}
