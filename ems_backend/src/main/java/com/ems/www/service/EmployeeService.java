package com.ems.www.service;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ems.www.dto.EmployeeRequestDTO;
import com.ems.www.dto.EmployeeResponseDTO;
import com.ems.www.model.Department;
import com.ems.www.model.Employee;
import com.ems.www.repository.DepartmentRepository;
import com.ems.www.repository.EmployeeRepository;

@Service
public class EmployeeService 
{
	@Autowired
	EmployeeRepository er;
	
	@Autowired
	DepartmentRepository dr;
	
	private Employee mapToEntity(EmployeeRequestDTO dto) 
	{
	    Employee e = new Employee();
	    e.setName(dto.getName());
	    e.setEmail(dto.getEmail());
	    e.setPhone(dto.getPhone());
	    e.setSalary(dto.getSalary());
	    if (dto.getDepartmentId() != null) 
	    {
	        Department dept = dr.findById(dto.getDepartmentId()).orElseThrow(() -> new RuntimeException("Department not found"));
	        e.setDepartment(dept);
	    }

	    return e;
	}

	private EmployeeResponseDTO mapToDTO(Employee e) 
	{
	    EmployeeResponseDTO dto = new EmployeeResponseDTO();
	    dto.setId(e.getId());
	    dto.setName(e.getName());
	    dto.setEmail(e.getEmail());
	    dto.setPhone(e.getPhone());
	    dto.setSalary(e.getSalary());
	    if (e.getDepartment() != null) 
	    {
	        dto.setDepartmentId(e.getDepartment().getId());
	        dto.setDepartmentName(e.getDepartment().getName());
	    }
	    return dto;
	}

	public EmployeeResponseDTO addEmployee(EmployeeRequestDTO dto)
	{
		Employee e=mapToEntity(dto);
		Employee added=er.save(e);
		return mapToDTO(added);
	}
	public List<EmployeeResponseDTO> getAllEmployees()
	{
		return er.findAll().stream().map(this::mapToDTO).toList();	
	}
	public EmployeeResponseDTO getEmployeeById(UUID id)
	{
		Employee e=er.findById(id).orElseThrow(()-> new RuntimeException("Employee Not Found"));
		return mapToDTO(e);
	}
	public EmployeeResponseDTO updateEmployee(UUID id, EmployeeRequestDTO dto)
	{
		Employee existing=er.findById(id).orElseThrow(()-> new RuntimeException("Employee Not Found"));
		existing.setName(dto.getName());
		existing.setEmail(dto.getEmail());
		existing.setPhone(dto.getPhone());
		existing.setSalary(dto.getSalary());
		if (dto.getDepartmentId()!= null)
		{
			Department dept = dr.findById(dto.getDepartmentId()).orElseThrow(() -> new RuntimeException("Department not found"));
			existing.setDepartment(dept);
		}
		return mapToDTO(er.save(existing));
	}
	public void deleteEmployeeById(UUID id)
	{
		Employee existing=er.findById(id).orElseThrow(()-> new RuntimeException("Employee Not Found"));
		er.delete(existing);
	}
}
