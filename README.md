# Leave Workflow System

A full-stack leave management application built with Next.js frontend and Express.js backend. This system allows employees to apply for leave and managers to approve/reject leave requests with a clean, modern interface.

## 🚀 Features

### Employee Features
- **Leave Application**: Submit leave requests with start and end dates
- **User Dashboard**: View personal leave status and history
- **Mock Authentication**: Demo login system for testing

### Manager Features
- **Leave Approval**: Review and approve/reject pending leave requests
- **Manager Dashboard**: View all pending requests from team members
- **Leave Summary**: Monthly summary of leave statistics
- **Role-based Access**: Secure access control for manager-only features


## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls

### Demo Users
The application includes two demo users for testing:

1. **Employee User**
   - ID: `u1`
   - Name: Maham Employee
   - Role: Employee
   - Can apply for leave and view personal dashboard

2. **Manager User**
   - ID: `u2`
   - Name: Maham Manager
   - Role: Manager
   - Can approve/reject leave requests and view summaries

### Workflow
1. **Login**: Choose a demo user on the landing page
2. **Employee Flow**: Apply for leave using the application form
3. **Manager Flow**: Review pending requests and approve/reject them
4. **Summary**: View monthly leave statistics
