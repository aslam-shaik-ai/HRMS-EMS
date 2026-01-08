package com.ems.www.service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.ems.www.dto.AdminLeaveSummaryDTO;
import com.ems.www.dto.LeaveRequestDTO;
import com.ems.www.dto.LeaveResponseDTO;
import com.ems.www.model.Employee;
import com.ems.www.model.LeaveRequest;
import com.ems.www.model.LeaveStatus;
import com.ems.www.repository.EmployeeRepository;
import com.ems.www.repository.LeaveRepository;
import com.ems.www.repository.UserRepository;

import io.jsonwebtoken.Claims;

@Service
public class LeaveService 
{
	@Autowired
	LeaveRepository lr;
	
	@Autowired
	EmployeeRepository er;
	
	@Autowired
	UserRepository ur;
	
	private LeaveResponseDTO mapToResponse(LeaveRequest leave) 
	{
        LeaveResponseDTO dto = new LeaveResponseDTO();
        dto.setId(leave.getId());
        dto.setEmployeeId(leave.getEmployee().getId());
        dto.setStartDate(leave.getStartDate());
        dto.setEndDate(leave.getEndDate());
        dto.setLeaveType(leave.getLeaveType());
        dto.setStatus(leave.getStatus());
        return dto;
    }
	
	public LeaveResponseDTO applyLeave(LeaveRequestDTO dto)
	{
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Claims claims = (Claims) auth.getPrincipal();
		UUID employeeId = UUID.fromString(claims.get("employeeId", String.class));
		Employee employee = er.findById(employeeId).orElseThrow(() -> new RuntimeException("Employee not found"));
		LeaveRequest leave=new LeaveRequest();
		leave.setStartDate(dto.getStartDate());
		leave.setEndDate(dto.getEndDate());
		leave.setLeaveType(dto.getLeaveType());
		leave.setStatus(LeaveStatus.PENDING);
		leave.setEmployee(employee);
		LeaveRequest saved=lr.save(leave);
		
		return mapToResponse(saved);
	}
	
	public List<LeaveResponseDTO> myLeaves()
	{
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		Claims claims = (Claims) auth.getPrincipal();
		UUID employeeId = UUID.fromString(claims.get("employeeId", String.class));
		Employee employee = er.findById(employeeId).orElseThrow(() -> new RuntimeException("Employee not found"));

		return lr.findByEmployee(employee).stream().map(this::mapToResponse).collect(Collectors.toList());
	}
	
	public List<LeaveResponseDTO> pendingLeaves()
	{
		return lr.findByStatus(LeaveStatus.PENDING).stream().map(this::mapToResponse).toList();
	}
	
	public LeaveResponseDTO approveLeave(UUID leaveId) 
	{
	    LeaveRequest leave = lr.findById(leaveId).orElseThrow(() -> new RuntimeException("Leave not found"));
	    leave.setStatus(LeaveStatus.APPROVED);
	    return mapToResponse(lr.save(leave));
	}
	
	public LeaveResponseDTO rejectLeave(UUID leaveId) 
	{
	    LeaveRequest leave = lr.findById(leaveId).orElseThrow(() -> new RuntimeException("Leave not found"));
	    leave.setStatus(LeaveStatus.REJECTED);
	    return mapToResponse(lr.save(leave));
	}
	
	public AdminLeaveSummaryDTO monthlyAdminLeaveSummary(int month, int year) 
	{

	    LocalDate start = LocalDate.of(year, month, 1);
	    LocalDate end = start.withDayOfMonth(start.lengthOfMonth());

	    long approved = lr.countByStatusAndStartDateBetween(LeaveStatus.APPROVED, start, end);

	    long pending = lr.countByStatusAndStartDateBetween(LeaveStatus.PENDING, start, end);

	    long rejected = lr.countByStatusAndStartDateBetween(LeaveStatus.REJECTED, start, end);

	    AdminLeaveSummaryDTO dto = new AdminLeaveSummaryDTO();
	    dto.setMonth(month);
	    dto.setYear(year);
	    dto.setApproved(approved);
	    dto.setPending(pending);
	    dto.setRejected(rejected);
	    dto.setTotalRequests(approved + pending + rejected);

	    return dto;
	}



}
