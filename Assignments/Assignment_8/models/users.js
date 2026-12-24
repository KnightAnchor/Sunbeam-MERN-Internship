const db = require("../db");

async function getAllUsers() {
  try {
    const sql = "select * from users";
    const [rows] = await db.execute(sql);
    console.log(rows);
  } catch (err) {
    console.log(err);
  }
}

async function getUserById(id) {
  try {
    const sql = "select * from users where id = ?";

    const [row] = await db.execute(sql, [id]);
    console.log(row);
  } catch (err) {
    console.log(err);
  }
}
async function getUserByEmail(email) {
  try {
    const sql = "select * from users where email = ?";

    const [row] = await db.execute(sql, [email]);
    console.log(row);
  } catch (err) {
    console.log(err);
  }
}
async function createUser(
  name,
  email,
  password,
  phone,
  designation,
  role,
  status,
) {
  try {
    const sql =
      "INSERT INTO users (name, email, passwd, mobile, birth, address, role) VALUES (?, ?, ?, ?, ?, ?, ?)";

    const [rows] = await db.execute(sql, [
      name,
      email,
      password,
      phone,
      "1970-01-01",
      designation || "",
      role || "ROLE_CUSTOMER",
    ]);
    console.log("User Entered Successfully");
  } catch (err) {
    console.log(err);
  }
}
async function updateUser(id, name, phone, designation) {
  try {
    const sql =
      "UPDATE users SET name = ?, mobile = ?, address = ? WHERE id = ?";

    const [row] = await db.execute(sql, [name, phone, designation, id]);
    console.log("User updated Successfully", row.affectedRows);
  } catch (err) {
    console.log(err);
  }
}

async function updateStatus(id, status) {
  console.log("User status is not supported by the assignment_7 users table");
}
async function deleteUser(id) {
  try {
    const sql = "DELETE FROM users WHERE id = ?";

    const [row] = await db.execute(sql, [id]);
    console.log("User updated Successfully", row.affectedRows);
  } catch (err) {
    console.log(err);
  }
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  updateStatus,
  deleteUser,
};
