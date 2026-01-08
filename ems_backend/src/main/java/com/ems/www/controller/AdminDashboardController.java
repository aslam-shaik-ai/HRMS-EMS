package com.ems.www.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ems.www.dto.AdminDashboardDTO;
import com.ems.www.service.AdminDashboardService;

@RestController
@RequestMapping("/dashboard")
public class AdminDashboardController 
{
	
	@Autowired
	AdminDashboardService ads;
	
	@GetMapping("/admin")
    public AdminDashboardDTO adminDashboard() 
    {
        return ads.adminDashboard();
    }
}
