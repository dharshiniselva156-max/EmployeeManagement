# Employee Management System

## Project Overview
This is a full-stack Employee Management System.
Using this application, users can Add, View, Search and Delete employees.

## Live Links
- **Frontend (Vercel):** https://employee-management-system-two-wine.vercel.app
- **Backend (Render):** https://employee-management-system-4k56.onrender.com/api/employees

## Tech Stack Used
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Deployment:** Vercel (Frontend), Render (Backend)
- **Version Control:** Git, GitHub

## Features
- Add Employee - Add a new employee
- View Employees - View all employees list
- Delete Employee - Delete an employee
- Search Employee - Search employees by name

## API Endpoints
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create a new employee
- `DELETE /api/employees/:id` - Delete an employee by ID

## How To Run This Project
1. Open the project in VS Code
2. Open the `frontend/index.html` file
3. Run it using Live Server
4. Backend is already deployed on Render

## CI / CD Explanation
### CI - Continuous Integration
When code is changed in VS Code and pushed to GitHub,
GitHub checks the code for errors and verifies the build.

### CD - Continuous Deployment
If the code is correct, Vercel automatically takes the code,
builds it and updates the live website. No manual upload is needed.

**Flow:** VS Code -> GitHub Push -> Vercel Auto Deploy -> Live Site Updated

## Problem Faced & Fix
**Problem:** When Add Employee was clicked, the employee was not added.
The browser console showed a `Mixed Content Error`.

**Reason:** The Frontend was running on `https`, but the Backend API URL
was using `http`. The browser blocked the `http` request for security reasons.

**Fix:** In `frontend/index.html` Line 41, changed
`http://employee-management-system-4k56.onrender.com`
to
`https://employee-management-system-4k56.onrender.com`
Then pushed the code to GitHub and redeployed it on Vercel.

## Developed By
Arunagirinathan