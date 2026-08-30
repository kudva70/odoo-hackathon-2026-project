const express = require('express');
const notificationController = require('./notification.controller');

const router = express.Router();

router.get('/user/:userId', notificationController.getByUser);
router.get('/user/:userId/unread-count', notificationController.getUnreadCount);
router.put('/:id/read', notificationController.markRead);
router.put('/user/:userId/read-all', notificationController.markAllRead);

module.exports = router;