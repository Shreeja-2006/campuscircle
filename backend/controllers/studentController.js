
const db = require("../config/db");

// Get student profile
const getStudentProfile = (req, res) => {
    const { studentId } = req.params;

    if (!studentId || isNaN(Number(studentId))) {
        return res.status(400).json({
            success: false,
            message: "Invalid student ID"
        });
    }

    const query = `
        SELECT
            s.id,
            s.name,
            s.email,
            s.college,
            s.course,
            s.year_of_study,
            s.bio,
            s.interests,
            s.skills,

            (
                SELECT COUNT(*)
                FROM connections c
                WHERE (c.sender_id = s.id OR c.receiver_id = s.id)
                AND c.status = 'accepted'
            ) AS totalConnections,

            (
                SELECT COUNT(*)
                FROM event_attendance ea
                WHERE ea.student_id = s.id
                AND ea.attendance_status = 'attended'
            ) AS totalEventsAttended

        FROM students s
        WHERE s.id = ?
    `;

    db.query(query, [studentId], (err, results) => {
        if (err) {
            console.error("Student profile error:", err.message);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch student profile"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.json({
            success: true,
            profile: results[0]
        });
    });
};

module.exports = { getStudentProfile };
