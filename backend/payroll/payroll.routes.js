const express = require('express');
const payrollController = require('./payroll.controller');

const router = express.Router();

router.get('/', payrollController.getAllPayroll);
router.get('/:userId', payrollController.getPayrollByUser);
router.put('/:userId', payrollController.updatePayroll);

module.exports = router;    