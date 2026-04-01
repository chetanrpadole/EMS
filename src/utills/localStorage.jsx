
const employees = [
  {
    id: 1,
    firstname: "Aarav",
    email: "e@e.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 0,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Create Landing Page",
        description: "Design and develop company landing page",
        date: "2026-02-20",
        category: "Frontend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Fix Navbar Bug",
        description: "Resolve responsive navbar issue",
        date: "2026-02-18",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "API Integration",
        description: "Connect frontend with backend APIs",
        date: "2026-02-22",
        category: "Backend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 2,
    firstname: "Vihaan",
    email: "employee2@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 0,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Database Schema Update",
        description: "Modify user table structure",
        date: "2026-02-15",
        category: "Database",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Authentication Module",
        description: "Implement JWT authentication",
        date: "2026-02-21",
        category: "Security",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Performance Optimization",
        description: "Improve API response time",
        date: "2026-02-19",
        category: "Optimization",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Unit Testing",
        description: "Write test cases for services",
        date: "2026-02-23",
        category: "Testing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 3,
    firstname: "Arjun",
    email: "employee3@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 0,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "UI Redesign",
        description: "Revamp dashboard UI",
        date: "2026-02-17",
        category: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Add Dark Mode",
        description: "Implement dark theme toggle",
        date: "2026-02-20",
        category: "Frontend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Fix Login Error",
        description: "Resolve invalid credential bug",
        date: "2026-02-18",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    firstname: "Ishita",
    email: "employee4@example.com",
    password: "123",
    taskCount: {
      active: 3,
      newTask: 0,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Deploy to Server",
        description: "Deploy latest build to production",
        date: "2026-02-16",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix CSS Issues",
        description: "Resolve cross-browser styling issues",
        date: "2026-02-21",
        category: "Frontend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Write Documentation",
        description: "Prepare API documentation",
        date: "2026-02-24",
        category: "Documentation",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Security Patch",
        description: "Fix vulnerability in auth system",
        date: "2026-02-19",
        category: "Security",
        active: false,
        newtask: false,
        completed: false,
        failed: true
      },
      {
        title: "Client Meeting",
        description: "Discuss requirements with client",
        date: "2026-02-22",
        category: "Meeting",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 5,
    firstname: "Rohan",
    email: "employee5@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 0,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Create Admin Panel",
        description: "Develop admin dashboard UI",
        date: "2026-02-20",
        category: "Frontend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Setup CI/CD",
        description: "Configure GitHub Actions workflow",
        date: "2026-02-18",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Bug Investigation",
        description: "Investigate payment gateway issue",
        date: "2026-02-19",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];

const admin = {
  id: 1,
  firstname: "Admin",
  email: "admin@example.com",
  password: "123"
};


export const setLocalStorage = () => {
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {admin,employees};
    
}
export { employees, admin }