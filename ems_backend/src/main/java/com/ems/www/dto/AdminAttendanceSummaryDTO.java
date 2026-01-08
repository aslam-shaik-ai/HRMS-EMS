package com.ems.www.dto;

public class AdminAttendanceSummaryDTO 
{

    private int month;
    private int year;
    private long totalEmployees;
    private long presentEntries;
    private long absentEntries;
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
	public long getTotalEmployees() {
		return totalEmployees;
	}
	public void setTotalEmployees(long totalEmployees) {
		this.totalEmployees = totalEmployees;
	}
	public long getPresentEntries() {
		return presentEntries;
	}
	public void setPresentEntries(long presentEntries) {
		this.presentEntries = presentEntries;
	}
	public long getAbsentEntries() {
		return absentEntries;
	}
	public void setAbsentEntries(long absentEntries) {
		this.absentEntries = absentEntries;
	}

}

