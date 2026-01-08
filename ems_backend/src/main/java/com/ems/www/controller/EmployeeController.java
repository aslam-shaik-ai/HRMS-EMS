package com.ems.www.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ems.www.dto.EmployeeRequestDTO;
import com.ems.www.dto.EmployeeResponseDTO;
import com.ems.www.service.EmployeeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/employees")
public class EmployeeController 
{
	@Autowired
	EmployeeService es;
	
	@PreAuthorize("hasRole('ADMIN')")
	@PostMapping
	public EmployeeResponseDTO addEmployee(@Valid @RequestBody EmployeeRequestDTO dto)
	{
		return es.addEmployee(dto);
	}
	@PreAuthorize("hasRole('ADMIN')")
	@GetMapping
	public List<EmployeeResponseDTO> getAllEmployees()
	{
		return es.getAllEmployees();
	}
	@GetMapping("/{id}")
	public EmployeeResponseDTO getEmployeeById(@PathVariable UUID id)
	{
		return es.getEmployeeById(id);
	}
	@PutMapping("/{id}")
	public EmployeeResponseDTO updateEmployee(@PathVariable UUID id, @Valid @RequestBody EmployeeRequestDTO dto)
	{
		return es.updateEmployee(id, dto);
	}
	@DeleteMapping("/{id}")
	public String deleteEmployeeById(@PathVariable UUID id)
	{
		es.deleteEmployeeById(id);
		return "Employee Deleted Successfully!..";
	}
}
