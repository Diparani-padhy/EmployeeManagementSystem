# 🧑‍💼 Employee Management System

A full-featured **Employee Management System** built with **Spring Boot**, **PostgreSQL**, and **JWT Authentication**.  
This project provides RESTful APIs to manage employees securely — including Create, Read, Update, Delete (CRUD) operations, pagination, and user authentication.

---

## 🚀 Features

- 🔐 **JWT Authentication** (login, register, token-based access)
- 👨‍💼 **Employee Management** (CRUD operations)
- 📃 **Pagination & Sorting** for large data handling
- 🗂️ **Spring Data JPA** for ORM and database operations
- 🐘 **PostgreSQL** as the database
- ⚙️ **Spring Boot** backend service with clean layered architecture (Controller, Service, Repository)
- 🧩 **Exception Handling & Validation**

---

## 🏗️ Project Structure

src
┣ 📂 config # Security & JWT configuration
┣ 📂 controller # REST API endpoints
┣ 📂 dto # Data Transfer Objects
┣ 📂 entity # JPA entities (User, Employee)
┣ 📂 repository # Spring Data JPA repositories
┣ 📂 security # JWT utility, filters, user details
┣ 📂 service # Business logic
┗ 📜 EmployeeManagementApplication.java

