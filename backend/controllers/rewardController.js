
const db = require("../config/db");

// Get student activity and reward points
const getStudentRewards = (req, res) => {
    const { studentId } = req.params;

    if (!studentId || isNaN(Number(studentId))) {
        return res.status(400).json({
            success: false,
            message: "Invalid student ID"
        });
    }

    const query = `
        SELECT
            (
                SELECT COUNT(*)
                FROM connections
                WHERE (sender_id = ? OR receiver_id = ?)
                AND status = 'accepted'
            ) AS acceptedConnections,

            (
                SELECT COUNT(*)
                FROM event_attendance
                WHERE student_id = ?
                AND attendance_status = 'attended'
            ) AS attendedEvents,

            (
                SELECT COUNT(*)
                FROM messages
                WHERE sender_id = ?
            ) AS messagesSent,

            (
                SELECT COUNT(DISTINCT DATE(created_at))
                FROM messages
                WHERE sender_id = ?
            ) AS activeChatDays
    `;

    db.query(
        query,
        [studentId, studentId, studentId, studentId, studentId],
        (err, results) => {
            if (err) {
                console.error("Rewards error:", err.message);

                return res.status(500).json({
                    success: false,
                    message: "Unable to fetch student rewards"
                });
            }

            const activity = results[0];

            const connectionPoints =
                Number(activity.acceptedConnections) * 10;

            const eventPoints =
                Number(activity.attendedEvents) * 20;

            const dailyPoints =
                Number(activity.activeChatDays) * 5;

            const totalPoints =
                connectionPoints + eventPoints + dailyPoints;

            res.json({
                success: true,
                studentId: Number(studentId),
                activity: {
                    acceptedConnections: Number(activity.acceptedConnections),
                    attendedEvents: Number(activity.attendedEvents),
                    messagesSent: Number(activity.messagesSent),
                    activeChatDays: Number(activity.activeChatDays)
                },
                rewards: {
                    connectionPoints,
                    eventPoints,
                    dailyPoints,
                    totalPoints
                }
            });
        }
    );
};

module.exports = { getStudentRewards };
