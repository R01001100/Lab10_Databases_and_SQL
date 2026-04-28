# 🗄️ Lab 10 — Databases & SQL

> **Activity 10 · Databases & SQL with Python**

> Technological University of the Philippines – Manila | Electronics Engineering Department

---

## 📋 Overview

This is the web version of the Lab 10 – Databases & SQL with Python laboratory activity. Instead of Python + SQLite running in the terminal, I recreated the same functionality as a browser-based app with my brothers' help. It's built as an interactive single-page application using HTML, CSS (Bootstrap 5), and vanilla JavaScript, with all data handled client-side in memory to simulate what a real SQLite-backed application would do.

---

## 🌐 Live Demo

👉 **[https://r01001100.github.io/Lab10_Databases_and_SQL/](https://r01001100.github.io/Lab10_Databases_and_SQL/)**

---

## ✨ Features

The app is organized into three modules, each corresponding to an additional exercise in the lab:

### 1. 📚 Course Enrollment Tracker
- Register students into one or more courses (many-to-many relationship)
- Prevents duplicate enrollments with a warning message
- Lists all courses a student is enrolled in
- Lists all students enrolled in a specific course
- Preloaded with a minimum of 10 students and 6 courses

### 2. 📅 Attendance Recording System
- Mark students as **Present** or **Absent** by date
- Filter attendance records by student name or date
- View a summary of attendance per student
- Simulates the `DATE()` function behavior used in SQL

### 3. 🪪 Profile Management
- Create and update a user profile with a display name and username
- Upload a profile photo (`.jpg`, `.jpeg`, `.png`, `.gif`, `.webp` — max 5 MB)
- Preview the uploaded image before saving
- Search for a profile by username and view a styled dashboard card
- Input validation for file type and size (mirrors server-side checks in Flask)

---

## Built With

<div align="left">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" height="60" alt="html5 logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" height="60" alt="css logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" height="60" alt="python logo"  />
</div>

---

## 📚 References

- Python Software Foundation. (n.d.). *sqlite3 — DB-API 2.0 interface for SQLite databases*. https://docs.python.org/3/library/sqlite3.html
- SQLite. (n.d.). *SQLite documentation*. https://www.sqlite.org/docs.html
- Bootstrap. (n.d.). *Bootstrap 5 documentation*. https://getbootstrap.com/docs/5.3/

---

## 👤 Author

**R01001100**

TUP – Manila | BS ECE