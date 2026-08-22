const db = require("./db");

db.query("SELECT 1 AS test", (err, results) => {
    if (err) {
        console.error(err);
        return;
    }

    console.log("Database test:", results);
    db.end();
});