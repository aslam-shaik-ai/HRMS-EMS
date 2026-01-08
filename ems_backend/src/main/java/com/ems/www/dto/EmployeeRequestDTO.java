package com.ems.www.dto;

import java.util.UUID;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;

public class EmployeeRequestDTO 
{
	@NotNull(message="Department Id is required")
	private UUID departmentId;
	
	@NotBlank(message="Name is required")
	private String name;
	
	@Email(message="Email should be valid")
	@NotBlank(message="Email is required")
    private String email;
	
	@Pattern(regexp="^[0-9]{10}$", message="Phone must be 10 digits")
    private String phone;
	
    @Positive(message="Salary must be positive")
    private Double salary;

	public UUID getDepartmentId() {
		return departmentId;
	}

	public void setDepartmentId(UUID departmentId) {
		this.departmentId = departmentId;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPhone() {
		return phone;
	}

	public void setPhone(String phone) {
		this.phone = phone;
	}

	public Double getSalary() {
		return salary;
	}

	public void setSalary(Double salary) {
		this.salary = salary;
	}
    
}
