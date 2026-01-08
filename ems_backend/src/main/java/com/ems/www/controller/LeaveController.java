package com.ems.www.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ems.www.dto.AdminLeaveSummaryDTO;
import com.ems.www.dto.LeaveRequestDTO;
import com.ems.www.dto.LeaveResponseDTO;
import com.ems.www.service.LeaveService;

@RestController
@RequestMapping("/leaves")
public class LeaveController 
{
	@Autowired
	LeaveService ls;
	
	@PostMapping("/apply")
	public LeaveResponseDTO applyLeave(@RequestBody LeaveRequestDTO dto)
	{
		return ls.applyLeave(dto);
	}
	
	@GetMapping("/myleaves")
	public List<LeaveResponseDTO> myLeaves()
	{
		return ls.myLeaves();
	}
	@GetMapping("/admin/pending")
	public List<LeaveResponseDTO> pendingLeaves() 
	{
	    return ls.pendingLeaves();
	}

	@PostMapping("/admin/approve/{id}")
	public LeaveResponseDTO approve(@PathVariable UUID id) 
	{
	    return ls.approveLeave(id);
	}

	@PostMapping("/admin/reject/{id}")
	public LeaveResponseDTO reject(@PathVariable UUID id) 
	{
	    return ls.rejectLeave(id);
	}
	
	@GetMapping("/admin/summary")
	public AdminLeaveSummaryDTO adminLeaveSummary(@RequestParam int month, @RequestParam int year) 
	{
	    return ls.monthlyAdminLeaveSummary(month, year);
	}


}
