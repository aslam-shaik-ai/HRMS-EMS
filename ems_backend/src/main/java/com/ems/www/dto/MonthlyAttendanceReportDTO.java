package com.ems.www.dto;

import java.util.List;

public class MonthlyAttendanceReportDTO 
{
    private int month;
    private int year;
    private long totalDays;
    private long presentDays;
    private long absentDays;
    private List<AttendanceRecordDTO> records;
    private double salary;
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
	public long getTotalDays() {
		return totalDays;
	}
	public void setTotalDays(long totalDays) {
		this.totalDays = totalDays;
	}
	public long getPresentDays() {
		return presentDays;
	}
	public void setPresentDays(long presentDays) {
		this.presentDays = presentDays;
	}
	public long getAbsentDays() {
		return absentDays;
	}
	public void setAbsentDays(long absentDays) {
		this.absentDays = absentDays;
	}
	public List<AttendanceRecordDTO> getRecords() {
		return records;
	}
	public void setRecords(List<AttendanceRecordDTO> records) {
		this.records = records;
	}
	public double getSalary() {
		return salary;
	}
	public void setSalary(double salary) {
		this.salary = salary;
	}
}
