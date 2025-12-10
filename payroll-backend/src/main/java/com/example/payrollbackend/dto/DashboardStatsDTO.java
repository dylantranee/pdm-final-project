package com.example.payrollbackend.dto;

public class DashboardStatsDTO {
	private long totalEmployees;
	private long activeContracts;
	private long pendingPayrolls;

	public long getTotalEmployees() {
		return totalEmployees;
	}

	public void setTotalEmployees(long totalEmployees) {
		this.totalEmployees = totalEmployees;
	}

	public long getActiveContracts() {
		return activeContracts;
	}

	public void setActiveContracts(long activeContracts) {
		this.activeContracts = activeContracts;
	}

	public long getPendingPayrolls() {
		return pendingPayrolls;
	}

	public void setPendingPayrolls(long pendingPayrolls) {
		this.pendingPayrolls = pendingPayrolls;
	}
}
