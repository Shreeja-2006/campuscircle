
const db = require("../config/db");

// 1. Get all events
const getEvents = (req, res) => {
    const query = `
        SELECT *
        FROM events
        ORDER BY event_date ASC
    `;

    db.query(query, (err, results) => {
       if (err) {
    if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            success: false,
            message: "Student is already registered for this event"
        });
    }

    console.error("Register event error:", err.message);

    return res.status(500).json({
        success: false,
        message: "Unable to register for event"
    });
}

        res.json({
            success: true,
            events: results
        });
    });
};

// 2. Register student for an event
const registerEvent = (req, res) => {
    const { studentId, eventId } = req.body;

    if (!studentId || !eventId) {
        return res.status(400).json({
            success: false,
            message: "Student ID and event ID are required"
        });
    }

    const query = `
        INSERT INTO event_attendance
        (student_id, event_id, attendance_status)
        VALUES (?, ?, 'registered')
    `;

    db.query(query, [studentId, eventId], (err, result) => {
        if (err) {
            console.error("Register event error:", err.message);
            return res.status(500).json({
                success: false,
                message: "Unable to register for event"
            });
        }

        res.status(201).json({
            success: true,
            message: "Event registration successful",
            registrationId: result.insertId
        });
    });
};

// 3. Get student's events
const getStudentEvents = (req, res) => {
    const { studentId } = req.params;

    const query = `
        SELECT
            e.id,
            e.title,
            e.description,
            e.event_date,
            e.location,
            e.event_link,
            ea.attendance_status
        FROM event_attendance ea
        JOIN events e ON ea.event_id = e.id
        WHERE ea.student_id = ?
        ORDER BY e.event_date ASC
    `;

    db.query(query, [studentId], (err, results) => {
        if (err) {
            console.error("Get student events error:", err.message);
            return res.status(500).json({
                success: false,
                message: "Unable to fetch student events"
            });
        }

        res.json({
            success: true,
            events: results
        });
    });
};
// 4. Get activities shared with other students
const getSharedEvents = (req, res) => {
    const { studentId } = req.params;

    const query = `
        SELECT
            s.id AS studentId,
            s.name AS studentName,
            e.id AS eventId,
            e.title AS eventName
        FROM event_attendance ea1
        JOIN event_attendance ea2
            ON ea1.event_id = ea2.event_id
        JOIN students s
            ON s.id = ea2.student_id
        JOIN events e
            ON e.id = ea1.event_id
        WHERE ea1.student_id = ?
          AND ea2.student_id != ?
          AND ea1.attendance_status = 'attended'
          AND ea2.attendance_status = 'attended'
        ORDER BY s.id, e.id
    `;

    db.query(query, [studentId, studentId], (err, results) => {
        if (err) {
            console.error("Shared events error:", err.message);
            return res.status(500).json({
                success: false,
                message: "Unable to fetch shared activities"
            });
        }

        const studentMap = {};

        results.forEach(row => {
            if (!studentMap[row.studentId]) {
                studentMap[row.studentId] = {
                    studentId: row.studentId,
                    studentName: row.studentName,
                    sharedEvents: [],
                    sharedEventCount: 0
                };
            }

            studentMap[row.studentId].sharedEvents.push({
                eventId: row.eventId,
                eventName: row.eventName
            });

            studentMap[row.studentId].sharedEventCount++;
        });

        res.json({
            success: true,
            sharedActivities: Object.values(studentMap)
        });
    });
};


module.exports = {
    getEvents,
    registerEvent,
    getStudentEvents,
     getSharedEvents
};

