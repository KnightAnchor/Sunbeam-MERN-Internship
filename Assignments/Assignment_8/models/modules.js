const db = require("../db");

// 1. Get all modules
async function getAllModules() {
  try {
    const sql = "SELECT * FROM modules";
    const [rows] = await db.execute(sql);

    console.log("All Modules:");
    console.log(rows);
  } catch (err) {
    console.log(err);
  }
}

// 2. Get module by ID
async function getModuleById(moduleId) {
  try {
    const sql = "SELECT * FROM modules WHERE module_id = ?";
    const [rows] = await db.execute(sql, [moduleId]);

    console.log("Module Details:");
    console.log(rows);
  } catch (err) {
    console.log(err);
  }
}

// 3. Get modules by course ID
async function getModulesByCourse(courseId) {
  try {
    const sql = "SELECT * FROM modules WHERE course_id = ?";
    const [rows] = await db.execute(sql, [courseId]);

    console.log("Modules Belonging to Course:");
    console.log(rows);
  } catch (err) {
    console.log(err);
  }
}

// 4. Create module
async function createModule(courseId, moduleName, description, plannedHours) {
  try {
    const sql = `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`;

    const [result] = await db.execute(sql, [
      courseId,
      moduleName,
      description,
      plannedHours,
    ]);

    console.log("Module Created Successfully");
    console.log("Inserted Module ID:", result.insertId);
  } catch (err) {
    console.log(err);
  }
}

// 5. Update module
async function updateModule(moduleId, moduleName, description, plannedHours) {
  try {
    const sql = `UPDATE modules
        SET module_name = ?, description = ?, planned_hours = ?
        WHERE module_id = ?`;

    const [result] = await db.execute(sql, [
      moduleName,
      description,
      plannedHours,
      moduleId,
    ]);

    console.log("Module Updated Successfully");
    console.log("Affected Rows:", result.affectedRows);
  } catch (err) {
    console.log(err);
  }
}

// 6. Update module status
async function updateModuleStatus(moduleId, status) {
  try {
    const sql = "UPDATE modules SET status = ? WHERE module_id = ?";
    const [result] = await db.execute(sql, [status, moduleId]);

    console.log("Module Status Updated");
    console.log("Affected Rows:", result.affectedRows);
  } catch (err) {
    console.log(err);
  }
}

// 7. Delete module
async function deleteModule(moduleId) {
  try {
    const sql = "DELETE FROM modules WHERE module_id = ?";
    const [result] = await db.execute(sql, [moduleId]);

    console.log("Module Deleted Successfully");
    console.log("Affected Rows:", result.affectedRows);
  } catch (err) {
    console.log(err);
  }
}

module.exports = {
  getAllModules,
  getModuleById,
  getModulesByCourse,
  createModule,
  updateModule,
  updateModuleStatus,
  deleteModule,
};
