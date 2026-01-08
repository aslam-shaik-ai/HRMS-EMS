package com.ems.www.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.ems.www.dto.EmployeeDashboardDTO;
import com.ems.www.model.Attendance;
import com.ems.www.model.AttendanceStatus;
import com.ems.www.model.Employee;
import com.ems.www.model.LeaveStatus;
import com.ems.www.model.User;
import com.ems.www.repository.AttendanceRepository;
import com.ems.www.repository.LeaveRepository;
import com.ems.www.repository.UserRepository;

@Service
public class EmployeeDashboardService 
{
	
	@Autowired
	LeaveRepository lr;
	
	@Autowired
	UserRepository ur;
	
	@Autowired
	AttendanceRepository ar;
	
	public EmployeeDashboardDTO employeeDashboard() 
	{

	    String username = SecurityContextHolder.getContext().getAuthentication().getName();

	    User user = ur.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));

	    Employee employee = user.getEmployee();
	    LocalDateTime start= LocalDate.now().atStartOfDay();
	    LocalDateTime end = LocalDate.now().atTime(LocalTime.MAX);
	    EmployeeDashboardDTO dto = new EmployeeDashboardDTO();

	    List<Attendance> todayAttendance=ar.findByEmployeeAndCheckInBetween(employee, start, end);
	    AttendanceStatus todayStatus=todayAttendance.isEmpty()?AttendanceStatus.ABSENT:todayAttendance.get(0).getStatus();
	    dto.setTodayStatus(todayStatus.name());
	    dto.setPendingLeaves(lr.countByEmployeeAndStatus(employee, LeaveStatus.PENDING));
	    dto.setApprovedLeaves(lr.countByEmployeeAndStatus(employee, LeaveStatus.APPROVED));

	    return dto;
	}
}
