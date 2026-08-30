const Notification = require('./notification.model');

const notificationController = {
    async getByUser(req, res) {
        try {
            const { userId } = req.params;
            const notifications = await Notification.getByUserId(userId);

            res.status(200).json({ success: true, data: notifications });
        } catch (error) {
            console.error('Error fetching notifications:', error);
            res.status(500).json({ success: false, message: 'Failed to fetch notifications' });
        }
    },

    async getUnreadCount(req, res) {
        try {
            const { userId } = req.params;
            const count = await Notification.getUnreadCount(userId);

            res.status(200).json({ success: true, data: { count } });
        } catch (error) {
            console.error('Error fetching unread count:', error);
            res.status(500).json({ success: false, message: 'Failed to fetch unread count' });
        }
    },

    async markRead(req, res) {
        try {
            const { id } = req.params;
            await Notification.markRead(id);

            res.status(200).json({ success: true, data: null });
        } catch (error) {
            console.error('Error marking notification read:', error);
            res.status(500).json({ success: false, message: 'Failed to mark as read' });
        }
    },

    async markAllRead(req, res) {
        try {
            const { userId } = req.params;
            await Notification.markAllRead(userId);

            res.status(200).json({ success: true, data: null });
        } catch (error) {
            console.error('Error marking all notifications read:', error);
            res.status(500).json({ success: false, message: 'Failed to mark all as read' });
        }
    }
};

module.exports = notificationController;