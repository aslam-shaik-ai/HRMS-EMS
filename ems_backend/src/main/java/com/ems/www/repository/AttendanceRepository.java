package com.ems.www.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ems.www.model.Attendance;
import com.ems.www.model.AttendanceStatus;
import com.ems.www.model.Employee;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, UUID> {

    // ✅ For check-in & check-out (single record per day)
    List<Attendance> findByEmployeeAndCheckInBetween(Employee employee, LocalDateTime start, LocalDateTime end);

    // ✅ Employee monthly attendance
    List<Attendance> findAllByEmployeeAndCheckInBetween(Employee employee, LocalDateTime start, LocalDateTime end);
    
    
    //    ✅ Admin monthly summary
    List<Attendance> findAllByCheckInBetween(LocalDateTime start, LocalDateTime end);

    
    // ✅ Admin dashboard - present count
    long countByStatusAndCheckInBetween(AttendanceStatus status, LocalDateTime start, LocalDateTime end);
}













