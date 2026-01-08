package com.ems.www.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.ems.www.dto.UserRequestDTO;
import com.ems.www.dto.UserResponseDTO;
import com.ems.www.model.Employee;
import com.ems.www.model.Role;
import com.ems.www.model.User;
import com.ems.www.repository.EmployeeRepository;
import com.ems.www.repository.UserRepository;

@Service
public class UserService 
{
	@Autowired
	UserRepository ur;
	
	@Autowired
	EmployeeRepository er;
	
	@Autowired
	BCryptPasswordEncoder encoder;
	private UserResponseDTO mapToDTO(User user) 
	{
	    UserResponseDTO dto = new UserResponseDTO();
	    dto.setId(user.getId());
	    dto.setUsername(user.getUsername());
	    dto.setRole(user.getRole().name());
	    if (user.getEmployee() != null) 
	    {
	        dto.setEmployeeId(user.getEmployee().getId());
	    }
	    return dto;
	}
	public UserResponseDTO register(UserRequestDTO dto) 
	{

	    User user = new User();
	    user.setUsername(dto.getUsername());
	    user.setPassword(encoder.encode(dto.getPassword()));
	    user.setRole(dto.getRole());

	    // 🔑 Role-based logic
	    
	    if (dto.getEmployeeId() != null) 
	    {
	        Employee emp = er.findById(dto.getEmployeeId()).orElseThrow(() -> new RuntimeException("Employee Not Found"));
	        user.setEmployee(emp);
	    }

	    // Enforce rule only for EMPLOYEE
	    
	    if (dto.getRole() == Role.EMPLOYEE && dto.getEmployeeId() == null) 
	    {
	        throw new RuntimeException("EmployeeId is required for EMPLOYEE role");
	    }

	    // ADMIN → employee remains null
	    
	    User savedUser = ur.save(user);
	    return mapToDTO(savedUser);
	}

}
