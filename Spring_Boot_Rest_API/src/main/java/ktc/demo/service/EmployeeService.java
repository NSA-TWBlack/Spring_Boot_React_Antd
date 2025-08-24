package ktc.demo.service;

import ktc.demo.dto.EmployeeCreateRequest;
import ktc.demo.dto.EmployeeResponse;
import ktc.demo.dto.EmployeeUpdateRequest;
import ktc.demo.entity.Employee;

import java.util.List;

public interface EmployeeService {
    EmployeeResponse create(EmployeeCreateRequest request);
    List<EmployeeResponse> findAll();
    EmployeeResponse findById(Long id);
    EmployeeResponse update(Long id, EmployeeUpdateRequest request);
    void delete(Long id);
}
