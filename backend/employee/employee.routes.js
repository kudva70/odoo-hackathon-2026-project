const express = require('express');
const employeeController = require('./employee.controller');

const router = express.Router();

// Note: specific/static routes must come before the ":userId" param route,
// otherwise Express would try to treat "sync" or "supabase/:id" as a userId.
router.post('/sync', employeeController.syncUser);
router.get('/supabase/:supabaseUserId', employeeController.getBySupabaseId);

router.get('/', employeeController.getAllEmployees);
router.get('/:userId', employeeController.getEmployeeById);
router.put('/:userId', employeeController.updateEmployeeProfile);

module.exports = router;    