package com.ems.www.service;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ems.www.model.Department;
import com.ems.www.repository.DepartmentRepository;

@Service
public class DepartmentService 
{
	@Autowired
	DepartmentRepository dr;
	
	public Department addDepartment(Department d)
	{
		return dr.save(d);
	}
	
	public List<Department> getAllDepartments()
	{
		return dr.findAll();
	}
	
	public Department getDepartmentByID(UUID id)
	{
		return dr.findById(id).orElseThrow(()-> new RuntimeException("Department Not Found"));
	}
	
	public Department updateDepartment(UUID id, Department newDept)
	{
		Department existing=dr.findById(id).get();
		existing.setName(newDept.getName());
		existing.setDescription(newDept.getDescription());
		return dr.save(existing);
	}
	
	public void deleteDepartmentById(UUID id)
	{
		Department d=dr.findById(id).orElseThrow(()-> new RuntimeException("Department Not Found"));
		if(d.getEmployees()!=null && !d.getEmployees().isEmpty())
		{
			throw new RuntimeException("Cannot Delete Department if Employee Is Existing");
		}
		dr.deleteById(id);
	}
}
