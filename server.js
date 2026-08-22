require('dotenv').config();

const express = require('express');
const cors = require('cors');


const attendanceRoutes = require('./backend/attendance/attendance.routes');
const employeeRoutes = require('./backend/employee/employee.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Employee Management API is running'
    });
});

app.use('/api/attendance', attendanceRoutes);
app.use('/api/employee', employeeRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});