package com.ems.www.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ems.www.dto.AdminDashboardDTO;
import com.ems.www.model.AttendanceStatus;
import com.ems.www.model.LeaveStatus;
import com.ems.www.repository.AttendanceRepository;
import com.ems.www.repository.EmployeeRepository;
import com.ems.www.repository.LeaveRepository;

@Service
public class AdminDashboardService 
{
	@Autowired
	EmployeeRepository er;
	
	@Autowired
	AttendanceRepository ar;
	
	@Autowired
	LeaveRepository lr;
	
	public AdminDashboardDTO adminDashboard() 
	{
		LocalDate today=LocalDate.now();

	    LocalDateTime start = LocalDate.now().atStartOfDay();
	    LocalDateTime end = LocalDate.now().atTime(LocalTime.MAX);

	    AdminDashboardDTO dto = new AdminDashboardDTO();
	    dto.setTotalEmployees(er.count());
	    dto.setPresentToday(ar.countByStatusAndCheckInBetween(AttendanceStatus.PRESENT, start, end));
	    dto.setOnLeaveToday(lr.countByStatusAndStartDateLessThanEqualAndEndDateGreaterThanEqual(LeaveStatus.APPROVED, today, today));

	    return dto;
	}
}
