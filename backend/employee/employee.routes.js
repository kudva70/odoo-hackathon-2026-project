const express = require('express');
const employeeController = require('./employee.controller');

const router = express.Router();

router.get('/', employeeController.getAllEmployees);
router.get('/:userId', employeeController.getEmployeeById);
router.put('/:userId', employeeController.updateEmployeeProfile);

module.exports = router;