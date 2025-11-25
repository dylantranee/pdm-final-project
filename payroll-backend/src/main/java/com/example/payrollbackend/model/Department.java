package com.example.payrollbackend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "DEPARTMENT")
public class Department {
	@Id
	@Column(name = "departmentID")
	private String departmentID;

	@Column(name = "departmentName")
	private String departmentName;

	public String getDepartmentID() {
		return departmentID;
	}

	public void setDepartmentID(String departmentID) {
		this.departmentID = departmentID;
	}

	public String getDepartmentName() {
		return departmentName;
	}

	public void setDepartmentName(String departmentName) {
		this.departmentName = departmentName;
	}
}
