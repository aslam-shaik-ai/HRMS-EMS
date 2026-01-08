package com.ems.www.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ems.www.dto.EmployeeDashboardDTO;
import com.ems.www.service.EmployeeDashboardService;

@RestController
@RequestMapping("/dashboard")
public class EmployeeDashboardController 
{
	
	@Autowired
	EmployeeDashboardService eds;
	
	@GetMapping("/employee")
    public EmployeeDashboardDTO employeeDashboard() 
    {
        return eds.employeeDashboard();
    }
}
