package com.ems.www.dto;

import java.time.LocalDate;

import com.ems.www.model.LeaveType;

public class LeaveRequestDTO 
{
	 private LocalDate startDate;
	 private LocalDate endDate;
	 private LeaveType leaveType;
	 
	 public LocalDate getStartDate() {
		 return startDate;
	 }
	 public void setStartDate(LocalDate startDate) {
		 this.startDate = startDate;
	 }
	 public LocalDate getEndDate() {
		 return endDate;
	 }
	 public void setEndDate(LocalDate endDate) {
		 this.endDate = endDate;
	 }
	 public LeaveType getLeaveType() {
		 return leaveType;
	 }
	 public void setLeaveType(LeaveType leaveType) {
		 this.leaveType = leaveType;
	 }
}
