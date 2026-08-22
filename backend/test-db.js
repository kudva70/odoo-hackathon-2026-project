const pool = require('./db');

async function testDatabase() {
    try {
        const [rows] = await pool.query(
            'SELECT DATABASE() AS database_name'
        );

        console.log('Database connected successfully!');
        console.log('Connected database:', rows[0].database_name);

        process.exit(0);
    } catch (error) {
        console.error('Database connection failed:');
        console.error(error.message);

        process.exit(1);
    }
}

testDatabase();
const db = require("./db");

db.query("SELECT 1 AS test", (err, results) => {
    if (err) {
        console.error(err);
        return;
    }

    console.log("Database test:", results);
    db.end();
});