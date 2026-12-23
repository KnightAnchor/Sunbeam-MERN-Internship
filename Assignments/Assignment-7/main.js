const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");

// DATABASE CONNECTION
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "your_password",
  database: "course_management",
  waitForConnections: true,
  connectionLimit: 10,
});

// 1. USERS MANAGEMENT
// 1. Get all users
async function getAllUsers() {
  const [rows] = await db.execute("SELECT * FROM users");
  return rows;
}

// 2. Get user by ID
async function getUserById(userId) {
  const [rows] = await db.execute("SELECT * FROM users WHERE userId = ?", [
    userId,
  ]);

  return rows.length ? rows[0] : null;
}

// 3. Get user by Email
async function getUserByEmail(email) {
  const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [
    email,
  ]);

  return rows.length ? rows[0] : null;
}

// 4. Create User
async function createUser(name, email, password, phone, designation, role) {
  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = `
        INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

  const values = [name, email, hashedPassword, phone, designation, role];

  const [result] = await db.execute(sql, values);

  return result.insertId;
}

// 5. Update User
async function updateUser(userId, name, phone, designation) {
  const sql = `
        UPDATE users
        SET name = ?, phone = ?, designation = ?
        WHERE userId = ?
    `;

  const [result] = await db.execute(sql, [name, phone, designation, userId]);

  return result.affectedRows;
}

// 6. Update User Status
async function updateUserStatus(userId, status) {
  const [result] = await db.execute(
    "UPDATE users SET status = ? WHERE userId = ?",
    [status, userId],
  );

  return result.affectedRows;
}

// 7. Delete User
async function deleteUser(userId) {
  const [result] = await db.execute("DELETE FROM users WHERE userId = ?", [
    userId,
  ]);

  return result.affectedRows;
}

// 2. COURSES MANAGEMENT
// 1. Get all courses
async function getAllCourses() {
  const [rows] = await db.execute("SELECT * FROM courses");

  return rows;
}

// 2. Get course by ID
async function getCourseById(courseId) {
  const [rows] = await db.execute("SELECT * FROM courses WHERE courseId = ?", [
    courseId,
  ]);

  return rows.length ? rows[0] : null;
}

// 3. Create Course
async function createCourse(
  courseName,
  description,
  startDate,
  endDate,
  totalPlannedHours,
) {
  const sql = `
        INSERT INTO courses
        (courseName, description, startDate, endDate, totalPlannedHours)
        VALUES (?, ?, ?, ?, ?)
    `;

  const values = [
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours,
  ];

  const [result] = await db.execute(sql, values);

  return result.insertId;
}

// 4. Update Course
async function updateCourse(
  courseId,
  courseName,
  description,
  startDate,
  endDate,
  totalPlannedHours,
) {
  const sql = `
        UPDATE courses
        SET courseName = ?,
            description = ?,
            startDate = ?,
            endDate = ?,
            totalPlannedHours = ?
        WHERE courseId = ?
    `;

  const values = [
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours,
    courseId,
  ];

  const [result] = await db.execute(sql, values);

  return result.affectedRows;
}

// 5. Update Course Status
async function updateCourseStatus(courseId, status) {
  const [result] = await db.execute(
    "UPDATE courses SET status = ? WHERE courseId = ?",
    [status, courseId],
  );

  return result.affectedRows;
}

// 6. Delete Course
async function deleteCourse(courseId) {
  const [result] = await db.execute("DELETE FROM courses WHERE courseId = ?", [
    courseId,
  ]);

  return result.affectedRows;
}

// 7. Get Courses By Status
async function getCoursesByStatus(status) {
  const [rows] = await db.execute("SELECT * FROM courses WHERE status = ?", [
    status,
  ]);

  return rows;
}

// 3. MODULES MANAGEMENT
// 1. Get all modules
async function getAllModules() {
  const [rows] = await db.execute("SELECT * FROM modules");

  return rows;
}

// 2. Get module by ID
async function getModuleById(moduleId) {
  const [rows] = await db.execute("SELECT * FROM modules WHERE moduleId = ?", [
    moduleId,
  ]);

  return rows.length ? rows[0] : null;
}

// 3. Get modules by Course ID
async function getModulesByCourse(courseId) {
  const [rows] = await db.execute("SELECT * FROM modules WHERE courseId = ?", [
    courseId,
  ]);

  return rows;
}

// 4. Create Module
async function createModule(courseId, moduleName, description, plannedHours) {
  const sql = `
        INSERT INTO modules
        (courseId, moduleName, description, plannedHours)
        VALUES (?, ?, ?, ?)
    `;

  const values = [courseId, moduleName, description, plannedHours];

  const [result] = await db.execute(sql, values);

  return result.insertId;
}

// 5. Update Module
async function updateModule(moduleId, moduleName, description, plannedHours) {
  const sql = `
        UPDATE modules
        SET moduleName = ?,
            description = ?,
            plannedHours = ?
        WHERE moduleId = ?
    `;

  const values = [moduleName, description, plannedHours, moduleId];

  const [result] = await db.execute(sql, values);

  return result.affectedRows;
}

// 6. Update Module Status
async function updateModuleStatus(moduleId, status) {
  const [result] = await db.execute(
    "UPDATE modules SET status = ? WHERE moduleId = ?",
    [status, moduleId],
  );

  return result.affectedRows;
}

// 7. Delete Module
async function deleteModule(moduleId) {
  const [result] = await db.execute("DELETE FROM modules WHERE moduleId = ?", [
    moduleId,
  ]);

  return result.affectedRows;
}

// ==========================================
// TESTING ALL FUNCTIONS
// ==========================================

async function main() {
  try {
    console.log("Database connected successfully!");

    // USER TESTING
    const userId = await createUser(
        "John",
        "john@gmail.com",
        "john123",
        "9876543210",
        "Developer",
        "Admin"
    );
    console.log("Created User:", userId);

    console.log(await getAllUsers());
    console.log(await getUserById(1));
    console.log(await getUserByEmail("john@gmail.com"));
    console.log(await updateUser(1, "John Doe", "9876543210", "Manager"));
    console.log(await updateUserStatus(1, "Inactive"));
    console.log(await deleteUser(1));

    // COURSE TESTING
    const courseId = await createCourse(
        "Full Stack Development",
        "Learn frontend and backend",
        "2026-12-25",
        "2027-03-25",
        120
    );
    console.log("Created Course:", courseId);

    console.log(await getAllCourses());
    console.log(await getCourseById(1));
    console.log(await updateCourse(
        1, "MERN Stack", "Full stack course",
        "2026-12-25", "2027-03-25", 150
    ));
    console.log(await updateCourseStatus(1, "Inactive"));
    console.log(await deleteCourse(1));
    console.log(await getCoursesByStatus("Active"));

    // MODULE TESTING
    const moduleId = await createModule(
        1,
        "Node.js",
        "Backend development",
        30
    );
    console.log("Created Module:", moduleId);

    console.log(await getAllModules());
    console.log(await getModuleById(1));
    console.log(await getModulesByCourse(1));
    console.log(await updateModule(1, "Express.js", "Backend framework", 40));
    console.log(await updateModuleStatus(1, "Inactive"));
    console.log(await deleteModule(1));
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await db.end();
  }
}

main();
