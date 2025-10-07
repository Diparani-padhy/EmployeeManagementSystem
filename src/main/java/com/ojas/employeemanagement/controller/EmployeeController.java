package com.ojas.employeemanagement.controller;

import com.ojas.employeemanagement.entity.Employee;
import com.ojas.employeemanagement.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    @Autowired
    private EmployeeRepository repo;

    @PostMapping
    public Employee create(@RequestBody Employee e) {
        return repo.save(e);
    }

    @GetMapping
    public List<Employee> all() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public Employee get(@PathVariable Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Not found"));
    }

    @PutMapping("/{id}")
    public Employee update(@PathVariable Long id, @RequestBody Employee emp) {
        Employee ex = repo.findById(id).orElseThrow(() -> new RuntimeException("Not found"));
        ex.setFirstName(emp.getFirstName());
        ex.setLastName(emp.getLastName());
        ex.setEmail(emp.getEmail());
        ex.setDepartment(emp.getDepartment());
        return repo.save(ex);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        repo.deleteById(id);
        return "Deleted";
    }
}
