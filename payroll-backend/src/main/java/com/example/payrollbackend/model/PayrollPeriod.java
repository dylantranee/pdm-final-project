package com.example.payrollbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
@Table(name = "PAYROLL_PERIOD")
public class PayrollPeriod {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "periodID")
	private Integer periodID;

	@Column(name = "periodName")
	private String periodName;

	@Column(name = "startDate")
	private LocalDate startDate;

	@Column(name = "endDate")
	private LocalDate endDate;

	@Column(name = "status")
	private String status; // e.g., Open, Closed

	public Integer getPeriodID() {
		return periodID;
	}

	public void setPeriodID(Integer periodID) {
		this.periodID = periodID;
	}

	public String getPeriodName() {
		return periodName;
	}

	public void setPeriodName(String periodName) {
		this.periodName = periodName;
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
}
