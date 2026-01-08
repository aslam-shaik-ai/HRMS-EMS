package com.ems.www.dto;

public class EmployeeDashboardDTO 
{
    private String todayStatus; 
    private long pendingLeaves;
    private long approvedLeaves;
    
	public String getTodayStatus() {
		return todayStatus;
	}
	public void setTodayStatus(String todayStatus) {
		this.todayStatus = todayStatus;
	}
	public long getPendingLeaves() {
		return pendingLeaves;
	}
	public void setPendingLeaves(long pendingLeaves) {
		this.pendingLeaves = pendingLeaves;
	}
	public long getApprovedLeaves() {
		return approvedLeaves;
	}
	public void setApprovedLeaves(long approvedLeaves) {
		this.approvedLeaves = approvedLeaves;
	}
}

