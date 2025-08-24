package ktc.demo.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import ktc.demo.dto.ApiResponse;
import ktc.demo.dto.EmployeeCreateRequest;
import ktc.demo.dto.EmployeeResponse;
import ktc.demo.dto.EmployeeUpdateRequest;
import ktc.demo.repository.EmployeeRepository;
import ktc.demo.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class EmployeeController {
    private final EmployeeService employeeService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<EmployeeResponse>>> findAll(HttpServletRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(employeeService.findAll(), request.getRequestURI()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<EmployeeResponse>> findById(@PathVariable Long id, HttpServletRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(employeeService.findById(id), request.getRequestURI()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<EmployeeResponse>> create(@Valid @RequestBody EmployeeCreateRequest request, HttpServletRequest httpServletRequest) {
        EmployeeResponse data = employeeService.create(request);
        return new ResponseEntity<>(ApiResponse.ok(data, httpServletRequest.getRequestURI()), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<EmployeeResponse>> update(@PathVariable Long id,@Valid @RequestBody EmployeeUpdateRequest request, HttpServletRequest httpServletRequest) {
        return ResponseEntity.ok(ApiResponse.ok(employeeService.update(id, request), httpServletRequest.getRequestURI()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<EmployeeResponse>> delete(@PathVariable Long id, HttpServletRequest httpServletRequest) {
        employeeService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok(null, httpServletRequest.getRequestURI()));
    }

}
