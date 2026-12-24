const db = require("./db");
const userModel = require("./models/users");
const courseModel = require("./models/courses");
const moduleModel = require("./models/modules");

async function runSmokeTest() {
  try {
    await db.execute("SELECT 1");
    console.log("Database connection successful");

    await userModel.getAllUsers();
    await userModel.getUserById(1);
    await courseModel.getAllCourses();
    await courseModel.getCourseById(1);
    await moduleModel.getAllModules();
    await moduleModel.getModuleById(1);
  } catch (error) {
    console.error("Application smoke test failed:", error.message);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
}

runSmokeTest();
