const db = require("../db");

async function getAllCourses() {
  try {
    const sql = "SELECT * FROM courses";
    const [rows] = await db.execute(sql);

    console.log("All Courses:");
    console.log(rows);
  } catch (err) {
    console.log(err);
  }
}

async function getCourseById(id) {
  try {
    const sql = "SELECT * FROM courses WHERE course_id = ?";
    const [rows] = await db.execute(sql, [id]);

    console.log("Course Details:");
    console.log(rows);
  } catch (err) {
    console.log(err);
  }
}

async function createCourse(
  course_name,
  description,
  start_date,
  end_date,
  total_planned_hours,
) {
  try {
    const sql = `INSERT INTO courses 
        (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`;

    const [result] = await db.execute(sql, [
      course_name,
      description,
      start_date,
      end_date,
      total_planned_hours,
    ]);

    console.log("Course Created Successfully");
    console.log("Inserted ID:", result.insertId);
  } catch (err) {
    console.log(err);
  }
}

async function updateCourse(
  id,
  course_name,
  description,
  start_date,
  end_date,
  total_planned_hours,
) {
  try {
    const sql = `UPDATE courses 
        SET course_name = ?, description = ?, start_date = ?, 
        end_date = ?, total_planned_hours = ?
        WHERE course_id = ?`;

    const [result] = await db.execute(sql, [
      course_name,
      description,
      start_date,
      end_date,
      total_planned_hours,
      id,
    ]);

    console.log("Course Updated Successfully");
    console.log("Affected Rows:", result.affectedRows);
  } catch (err) {
    console.log(err);
  }
}

async function updateCourseStatus(courseId, status) {
  try {
    const sql = "UPDATE courses SET status = ? WHERE course_id = ?";
    const [result] = await db.execute(sql, [status, courseId]);

    console.log("Course Status Updated");
    console.log("Affected Rows:", result.affectedRows);
  } catch (err) {
    console.log(err);
  }
}

async function deleteCourse(courseId) {
  try {
    const sql = "DELETE FROM courses WHERE course_id = ?";
    const [result] = await db.execute(sql, [courseId]);

    console.log("Course Deleted");
    console.log("Affected Rows:", result.affectedRows);
  } catch (err) {
    console.log(err);
  }
}

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  updateCourseStatus,
  deleteCourse,
};
