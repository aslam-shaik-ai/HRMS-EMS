package com.ems.www.dto;

import java.util.UUID;

import com.ems.www.model.Role;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class UserRequestDTO 
{
	@NotBlank
	private String username;
	
	@NotBlank
	private String password;
	
	@NotNull(message="Role must required")
	private Role role;
	
	@NotNull(message="employeeId is required")
	private UUID employeeId;
	
	public String getUsername() {
		return username;
	}
	public void setUsername(String username) {
		this.username = username;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public Role getRole() {
		return role;
	}
	public void setRole(Role role) {
		this.role = role;
	}
	public UUID getEmployeeId() {
		return employeeId;
	}
	public void setEmployeeId(UUID employeeId) {
		this.employeeId = employeeId;
	}
}
