require('dotenv').config();

const express = require('express');
const cors = require('cors');


const attendanceRoutes = require('./backend/attendance/attendance.routes');
const employeeRoutes = require('./backend/employee/employee.routes');
const payrollRoutes = require('./backend/payroll/payroll.routes');
const leaveRoutes = require('./backend/leave/leave.routes');
const analyticsRoutes = require('./backend/analytics/analytics.routes');
const notificationRoutes = require('./backend/notifications/notification.routes');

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
app.use('/api/payroll', payrollRoutes);
app.use('/api/leave', leaveRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/notifications', notificationRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});