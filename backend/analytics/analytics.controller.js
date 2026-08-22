const Analytics = require('./analytics.model');

const analyticsController = {
    async getOverview(req, res) {
        try {
            const overview = await Analytics.getOverview();
            res.status(200).json({ success: true, data: overview });
        } catch (error) {
            console.error('Error fetching analytics overview:', error);
            res.status(500).json({ success: false, message: 'Failed to fetch analytics overview' });
        }
    },

    async getAttendanceSummary(req, res) {
        try {
            const summary = await Analytics.getAttendanceSummary();
            res.status(200).json({ success: true, data: summary });
        } catch (error) {
            console.error('Error fetching attendance summary:', error);
            res.status(500).json({ success: false, message: 'Failed to fetch attendance summary' });
        }
    },

    async getLeaveSummary(req, res) {
        try {
            const summary = await Analytics.getLeaveSummary();
            res.status(200).json({ success: true, data: summary });
        } catch (error) {
            console.error('Error fetching leave summary:', error);
            res.status(500).json({ success: false, message: 'Failed to fetch leave summary' });
        }
    },

    async getPayrollSummary(req, res) {
        try {
            const summary = await Analytics.getPayrollSummary();
            res.status(200).json({ success: true, data: summary });
        } catch (error) {
            console.error('Error fetching payroll summary:', error);
            res.status(500).json({ success: false, message: 'Failed to fetch payroll summary' });
        }
    }
};

module.exports = analyticsController;