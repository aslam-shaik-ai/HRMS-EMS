package com.ems.www.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ems.www.model.Employee;
import com.ems.www.model.LeaveRequest;
import com.ems.www.model.LeaveStatus;

@Repository
public interface LeaveRepository extends JpaRepository<LeaveRequest, UUID> 
{
	List<LeaveRequest> findByEmployee(Employee employee);
	
	Optional<LeaveRequest> findByemployeeAndStartDate(Employee employee, LocalDate startDate);
	
	List<LeaveRequest> findByStatus(LeaveStatus status);
	
	List<LeaveRequest> findByStartDateBetween(LocalDate start, LocalDate end);
	
	long countByStatus(LeaveStatus status);
	
    long countByStatusAndStartDateBetween(LeaveStatus status, LocalDate start, LocalDate end);
    
    long countByStatusAndStartDateLessThanEqualAndEndDateGreaterThanEqual(LeaveStatus status, LocalDate date1, LocalDate date2);
    
    long countByEmployeeAndStatus(Employee employee, LeaveStatus status);

}
