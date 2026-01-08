package com.ems.www.dto;

import java.time.LocalDateTime;

import com.ems.www.model.AttendanceStatus;

public class AttendanceRecordDTO 
{
    private AttendanceStatus status;
    private LocalDateTime checkIn;
    private LocalDateTime checkOut;
    
	public AttendanceStatus getStatus() {
		return status;
	}
	public void setStatus(AttendanceStatus status) {
		this.status = status;
	}
	public LocalDateTime getCheckIn() {
		return checkIn;
	}
	public void setCheckIn(LocalDateTime checkIn) {
		this.checkIn = checkIn;
	}
	public LocalDateTime getCheckOut() {
		return checkOut;
	}
	public void setCheckOut(LocalDateTime checkOut) {
		this.checkOut = checkOut;
	}
}
