package com.ems.www.dto;

public class AdminLeaveSummaryDTO 
{

    private int month;
    private int year;
    private long totalRequests;
    private long approved;
    private long pending;
    private long rejected;
	public int getMonth() {
		return month;
	}
	public void setMonth(int month) {
		this.month = month;
	}
	public int getYear() {
		return year;
	}
	public void setYear(int year) {
		this.year = year;
	}
	public long getTotalRequests() {
		return totalRequests;
	}
	public void setTotalRequests(long totalRequests) {
		this.totalRequests = totalRequests;
	}
	public long getApproved() {
		return approved;
	}
	public void setApproved(long approved) {
		this.approved = approved;
	}
	public long getPending() {
		return pending;
	}
	public void setPending(long pending) {
		this.pending = pending;
	}
	public long getRejected() {
		return rejected;
	}
	public void setRejected(long rejected) {
		this.rejected = rejected;
	}
}
