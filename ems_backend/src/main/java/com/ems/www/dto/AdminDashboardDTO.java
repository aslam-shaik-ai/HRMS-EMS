package com.ems.www.dto;

public class AdminDashboardDTO 
{
    private long totalEmployees;
    private long presentToday;
    private long onLeaveToday;
	public long getTotalEmployees() {
		return totalEmployees;
	}
	public void setTotalEmployees(long totalEmployees) {
		this.totalEmployees = totalEmployees;
	}
	public long getPresentToday() {
		return presentToday;
	}
	public void setPresentToday(long presentToday) {
		this.presentToday = presentToday;
	}
	public long getOnLeaveToday() {
		return onLeaveToday;
	}
	public void setOnLeaveToday(long onLeaveToday) {
		this.onLeaveToday = onLeaveToday;
	}

}

