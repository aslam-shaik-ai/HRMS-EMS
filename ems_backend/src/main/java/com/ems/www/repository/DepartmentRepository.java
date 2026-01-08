package com.ems.www.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ems.www.model.Department;

@Repository
public interface DepartmentRepository extends JpaRepository<Department, UUID>
{

}
