package com.ems.www.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ems.www.model.Department;
import com.ems.www.service.DepartmentService;

@RestController
@RequestMapping("/departments")
public class DepartmentController 
{
	@Autowired
	DepartmentService ds;
	
	@PostMapping
	public Department addDepartment(@RequestBody Department d)
	{
		return ds.addDepartment(d);
	}
	
	@GetMapping
	public List<Department> getAllDepartments()
	{
		return ds.getAllDepartments();
	}
	
	@GetMapping("/{id}")
	public Department getDepartmentById(@PathVariable UUID id)
	{
		return ds.getDepartmentByID(id);
	}
	
	@PutMapping("/{id}")
	public Department updateDepartment(@PathVariable UUID id, @RequestBody Department d)
	{
		return ds.updateDepartment(id, d);
	}
	
	@DeleteMapping("/{id}")
	public String deleteDepartmentById(@PathVariable UUID id)
	{
		ds.deleteDepartmentById(id);
		return "Department deleted Successfully!..";
	}
}
