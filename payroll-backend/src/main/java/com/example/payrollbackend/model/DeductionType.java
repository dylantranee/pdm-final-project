package com.example.payrollbackend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "DEDUCTION_TYPE")
public class DeductionType {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "deductionTypeID")
	private Integer deductionTypeID;

	@Column(name = "deductionName")
	private String deductionName;
	@Column(name = "isPreTax")
	private Boolean isPreTax;

	public Integer getDeductionTypeID() {
		return deductionTypeID;
	}

	public void setDeductionTypeID(Integer deductionTypeID) {
		this.deductionTypeID = deductionTypeID;
	}

	public String getDeductionName() {
		return deductionName;
	}

	public void setDeductionName(String deductionName) {
		this.deductionName = deductionName;
	}

	public Boolean getIsPreTax() {
		return isPreTax;
	}

	public void setIsPreTax(Boolean isPreTax) {
		this.isPreTax = isPreTax;
	}
}
