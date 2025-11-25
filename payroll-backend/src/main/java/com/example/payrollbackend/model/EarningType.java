package com.example.payrollbackend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "EARNING_TYPE")
public class EarningType {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "earningTypeID")
	private Integer earningTypeID;

	@Column(name = "earningName")
	private String earningName;
	@Column(name = "isTaxable")
	private Boolean isTaxable;
	@Column(name = "isRecurring")
	private Boolean isRecurring;

	public Integer getEarningTypeID() {
		return earningTypeID;
	}

	public void setEarningTypeID(Integer earningTypeID) {
		this.earningTypeID = earningTypeID;
	}

	public String getEarningName() {
		return earningName;
	}

	public void setEarningName(String earningName) {
		this.earningName = earningName;
	}

	public Boolean getIsTaxable() {
		return isTaxable;
	}

	public void setIsTaxable(Boolean isTaxable) {
		this.isTaxable = isTaxable;
	}

	public Boolean getIsRecurring() {
		return isRecurring;
	}

	public void setIsRecurring(Boolean isRecurring) {
		this.isRecurring = isRecurring;
	}
}
