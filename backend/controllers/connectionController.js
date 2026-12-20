
const db = require("../config/db");

// 1. Get all students
const getStudents = (req, res) => {
    const query = `
        SELECT id, name, college, course, year_of_study,
               bio, interests, skills
        FROM students
    `;

    db.query(query, (err, results) => {
        if (err) {
    console.error("Get students error:", err.message); // Print actual SQL error
    return res.status(500).json({
        success: false,
        message: "Unable to fetch students"
    });
}

        res.json({
            success: true,
            students: results
        });
    });
};

// 2. Send connection request
const sendRequest = (req, res) => {
    const { senderId, receiverId } = req.body;

    if (!senderId || !receiverId || senderId == receiverId) {
        return res.status(400).json({
            success: false,
            message: "Invalid student details"
        });
    }

    const checkQuery = `
        SELECT id FROM connections
        WHERE (sender_id = ? AND receiver_id = ?)
           OR (sender_id = ? AND receiver_id = ?)
    `;

    db.query(
        checkQuery,
        [senderId, receiverId, receiverId, senderId],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Unable to check request"
                });
            }

            if (results.length > 0) {
                return res.status(409).json({
                    success: false,
                    message: "Connection request already exists"
                });
            }

            const insertQuery = `
                INSERT INTO connections (sender_id, receiver_id, status)
                VALUES (?, ?, 'pending')
            `;

            db.query(
                insertQuery,
                [senderId, receiverId],
                (err, result) => {
                    if (err) {
                        return res.status(500).json({
                            success: false,
                            message: "Unable to send request"
                        });
                    }

                    res.status(201).json({
                        success: true,
                        message: "Connection request sent",
                        requestId: result.insertId
                    });
                }
            );
        }
    );
};

// 3. Accept or reject request
const updateRequest = (req, res) => {
    const { requestId } = req.params;
    const { status, receiverId } = req.body;

    if (!["accepted", "rejected"].includes(status) || !receiverId) {
        return res.status(400).json({
            success: false,
            message: "Invalid request details"
        });
    }

    const query = `
        UPDATE connections
        SET status = ?
        WHERE id = ? AND receiver_id = ? AND status = 'pending'
    `;

    db.query(query, [status, requestId, receiverId], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to update request"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Pending request not found"
            });
        }

        res.json({
            success: true,
            message: `Request ${status} successfully`
        });
    });
};

// 4. Get accepted connections of a student
const getConnections = (req, res) => {
    const { studentId } = req.params;

    const query = `
        SELECT
            s.id,
            s.name,
            s.college,
            s.course,
            s.year_of_study,
            s.bio,
            s.interests,
            s.skills
        FROM connections c
        JOIN students s
          ON s.id = CASE
              WHEN c.sender_id = ? THEN c.receiver_id
              ELSE c.sender_id
          END
        WHERE (c.sender_id = ? OR c.receiver_id = ?)
          AND c.status = 'accepted'
    `;

    db.query(query, [studentId, studentId, studentId], (err, results) => {
        if (err) {
             console.error("Update request error:", err.message);
            return res.status(500).json({
                success: false,
                message: "Unable to fetch connections"
                
            });
        }

        res.json({
            success: true,
            connections: results
        });
    });
};

module.exports = {
    getStudents,
    sendRequest,
    updateRequest,
    getConnections
};
