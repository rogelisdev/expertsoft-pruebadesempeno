import mysql from "mysql2/promise"

//connection with DATABASE
export const pool = mysql.createPool({
    host:"127.0.0.1",
    user:"root",
    database:"pd_rogelis_garcia_sierra",
    password:"Qwe.123*"
})

//connection validation
async function dbConnection() {
   try {
    const connection = await pool.getConnection();
    console.log("Database connected successfully");
    connection.release();    
   } catch (error) {
    console.error("Database connection failed:", error);
   }
}

//database rendering
dbConnection();