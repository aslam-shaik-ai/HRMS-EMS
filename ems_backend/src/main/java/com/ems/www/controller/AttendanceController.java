package com.ems.www.controller;

import java.util.Map;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ems.www.dto.AdminAttendanceSummaryDTO;
import com.ems.www.dto.MonthlyAttendanceReportDTO;
import com.ems.www.model.Attendance;
import com.ems.www.service.AttendanceService;

import io.jsonwebtoken.Claims;

@RestController
@RequestMapping("/attendance")
public class AttendanceController 
{
	@Autowired
	AttendanceService as;
	
	@PostMapping("/check-in")
	public Attendance checkIn(Authentication authentication)
	{
		Claims claims=(Claims) authentication.getPrincipal();
		UUID employeeId=UUID.fromString(claims.get("employeeId", String.class));
		
		return as.checkIn(employeeId);
	}
	
	@PostMapping("/check-out")
	public Attendance checkOut(Authentication authentication) 
	{
	    Claims claims = (Claims) authentication.getPrincipal();
	    UUID employeeId = UUID.fromString(claims.get("employeeId", String.class));

	    return as.checkOut(employeeId);
	} 
	
	@GetMapping("/my-report")
	public MonthlyAttendanceReportDTO myReport(@RequestParam int month, @RequestParam int year, Authentication authentication) 
	{
		Claims claims = (Claims) authentication.getPrincipal();
	    UUID employeeId = UUID.fromString(claims.get("employeeId", String.class));
	    
	    return as.myMonthlyReport(employeeId, month, year);
	}
	
	@GetMapping("/today-status")
	public Map<String, Object> todayStatus(Authentication authentication) 
	{
		Claims claims=(Claims) authentication.getPrincipal();
		UUID employeeId=UUID.fromString(claims.get("employeeId", String.class));
	    return as.todayAttendanceStatus(employeeId);
	}

	@GetMapping("/admin/employee-report")
	public MonthlyAttendanceReportDTO employeeMonthlyReport(@RequestParam UUID employeeId, @RequestParam int month, @RequestParam int year) 
	{

	    return as.employeeMonthlyReport(employeeId, month, year);
	}
	
	@GetMapping("/admin/summary")
	public AdminAttendanceSummaryDTO adminSummary(@RequestParam int month, @RequestParam int year) 
	{
	    return as.monthlyAdminSummary(month, year);
	}
}
