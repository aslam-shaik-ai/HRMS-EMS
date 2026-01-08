package com.ems.www.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.YearMonth;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ems.www.dto.AdminAttendanceSummaryDTO;
import com.ems.www.dto.AttendanceRecordDTO;
import com.ems.www.dto.MonthlyAttendanceReportDTO;
import com.ems.www.model.Attendance;
import com.ems.www.model.AttendanceStatus;
import com.ems.www.model.Employee;
import com.ems.www.repository.AttendanceRepository;
import com.ems.www.repository.EmployeeRepository;
import com.ems.www.repository.UserRepository;

@Service
public class AttendanceService 
{
	@Autowired
	AttendanceRepository ar;
	
	@Autowired
	EmployeeRepository er;
	
	@Autowired
	UserRepository ur;
	
	/* ================= CHECK IN ================= */
	
	public Attendance checkIn(UUID employeeId)
	{
		Employee employee=er.findById(employeeId).orElseThrow(()-> new RuntimeException("Employee Not Found"));
		LocalDateTime start = LocalDate.now().atStartOfDay();
		LocalDateTime end = LocalDate.now().atTime(LocalTime.MAX);
		
		List<Attendance> existingAttendance=ar.findByEmployeeAndCheckInBetween(employee, start, end);
		if(!existingAttendance.isEmpty())
		{
			throw new RuntimeException("Already Checked In Today");
		}
		Attendance attendance=new Attendance();
		attendance.setEmployee(employee);
		attendance.setCheckIn(LocalDateTime.now());
		attendance.setStatus(AttendanceStatus.PRESENT);
		return ar.save(attendance);
	}
	
	/* ================= CHECK OUT ================= */
	
	public Attendance checkOut(UUID employeeId) 
	{
	    Employee employee = er.findById(employeeId).orElseThrow(() -> new RuntimeException("Employee not found"));

	    LocalDateTime start = LocalDate.now().atStartOfDay();
	    LocalDateTime end = LocalDate.now().atTime(LocalTime.MAX);


	    List<Attendance> attendanceList = ar.findByEmployeeAndCheckInBetween(employee, start, end);

	    if(attendanceList.isEmpty())
	    {
	    	throw new RuntimeException("CheckIn not done yet");
	    }
	    
	    Attendance attendance = attendanceList.get(0);
	    
	    if(attendance.getCheckOut() != null) {
	        throw new RuntimeException("Already Checked Out Today");
	    }
	    
	    attendance.setCheckOut(LocalDateTime.now());

	    return ar.save(attendance);
	}
	
	/* ================= TODAY ATTENDANCE STATUS ================= */
	
	public Map<String, Object> todayAttendanceStatus(UUID employeeId) 
	{
		Employee employee=er.findById(employeeId).orElseThrow(() -> new RuntimeException("Employee Not Found"));
	    LocalDateTime start = LocalDate.now().atStartOfDay();
	    LocalDateTime end = LocalDate.now().atTime(LocalTime.MAX);

	    List<Attendance> list = ar.findByEmployeeAndCheckInBetween(employee, start, end);

	    Map<String, Object> res = new HashMap<>();
	    if(list.isEmpty())
	    {
	    	res.put("status", "NOT_CHECKED_IN");
	    	return res;
	    }
	    Attendance attendance=list.get(0);
	    res.put("attendanceId", attendance.getId());
	    res.put("checkInTime", attendance.getCheckIn());
	    
	    if (attendance.getCheckOut() == null) 
	    {
	        res.put("status", "CHECKED_IN");
	    } 
	    else 
	    {
	        res.put("status", "CHECKED_OUT");
	        res.put("checkOutTime", attendance.getCheckOut());
	    }
	    
	 // ✅ ADD: Admin dashboard present / absent count
	    
	    long present = ar.countByStatusAndCheckInBetween(
	            AttendanceStatus.PRESENT, start, end
	    );

	    long totalEmployees = er.count();
	    long absent = totalEmployees - present;

	    res.put("present", present);
	    res.put("absent", absent);


	    return res;
	    
	 }

	/* ================= EMPLOYEE REPORT ================= */
	
	public MonthlyAttendanceReportDTO myMonthlyReport(UUID employeeId, int month, int year)
	{
		Employee employee = er.findById(employeeId).orElseThrow(() -> new RuntimeException("Employee Not Found"));
		YearMonth ym=YearMonth.of(year,  month);
		LocalDateTime start = ym.atDay(1).atStartOfDay();
		LocalDateTime end = ym.atEndOfMonth().atTime(LocalTime.MAX);
		List<Attendance> list =ar.findByEmployeeAndCheckInBetween(employee, start, end);
		long present = list.stream().filter(a -> a.getStatus() == AttendanceStatus.PRESENT).count();
		long absent = list.stream().filter(a -> a.getStatus() == AttendanceStatus.ABSENT).count();
		
		List<AttendanceRecordDTO> records = list.stream().map(a -> 
		{
		    AttendanceRecordDTO dto = new AttendanceRecordDTO();
		    dto.setStatus(a.getStatus());
		    dto.setCheckIn(a.getCheckIn());
		    dto.setCheckOut(a.getCheckOut());
		    return dto;
		}).toList();
		MonthlyAttendanceReportDTO report = new MonthlyAttendanceReportDTO();
		report.setMonth(month);
		report.setYear(year);
		report.setTotalDays(start.toLocalDate().lengthOfMonth());
		report.setPresentDays(present);
		report.setAbsentDays(absent);
		report.setRecords(records);
		report.setSalary(employee.getSalary());

		return report;
	}
	
	/* ================= ADMIN REPORT ================= */
	
	public MonthlyAttendanceReportDTO employeeMonthlyReport(UUID employeeId, int month, int year) 
	{

	    Employee employee = er.findById(employeeId).orElseThrow(() -> new RuntimeException("Employee not found"));

	    LocalDateTime start = LocalDate.of(year, month, 1).atStartOfDay();
	    LocalDateTime end = LocalDate.now().atTime(LocalTime.MAX);

	    List<Attendance> list =ar.findAllByEmployeeAndCheckInBetween(employee, start, end);

	    long present = list.stream().filter(a -> a.getStatus() == AttendanceStatus.PRESENT).count();

	    long absent = list.stream().filter(a -> a.getStatus() == AttendanceStatus.ABSENT).count();

	    List<AttendanceRecordDTO> records = list.stream().map(a -> 
	    {
	        AttendanceRecordDTO dto = new AttendanceRecordDTO();
	        dto.setStatus(a.getStatus());
	        dto.setCheckIn(a.getCheckIn());
	        dto.setCheckOut(a.getCheckOut());
	        return dto;
	    }).toList();

	    MonthlyAttendanceReportDTO report = new MonthlyAttendanceReportDTO();
	    report.setMonth(month);
	    report.setYear(year);
	    report.setTotalDays(start.toLocalDate().lengthOfMonth());
	    report.setPresentDays(present);
	    report.setAbsentDays(absent);
	    report.setRecords(records);

	    return report;
	}
	
	/* ================= ADMIN SUMMARY ================= */
	
	public AdminAttendanceSummaryDTO monthlyAdminSummary(int month, int year) 
	{

	    LocalDateTime start = LocalDate.of(year, month, 1).atStartOfDay();
	    LocalDateTime end = LocalDate.now().atTime(LocalTime.MAX);

	    List<Attendance> list =ar.findAllByCheckInBetween(start, end);

	    long present = list.stream().filter(a -> a.getStatus() == AttendanceStatus.PRESENT).count();

	    long absent = list.stream().filter(a -> a.getStatus() == AttendanceStatus.ABSENT).count();

	    long totalEmployees = er.count();

	    AdminAttendanceSummaryDTO dto = new AdminAttendanceSummaryDTO();
	    dto.setMonth(month);
	    dto.setYear(year);
	    dto.setTotalEmployees(totalEmployees);
	    dto.setPresentEntries(present);
	    dto.setAbsentEntries(absent);

	    return dto;
	}




}
