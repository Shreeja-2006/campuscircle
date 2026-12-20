
const db = require("../config/db");

// Send a message
const sendMessage = (req, res) => {
    const { chatId, senderId, message } = req.body;

    if (!chatId || !senderId || !message || !message.trim()) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const query = `
        INSERT INTO messages (chat_id, sender_id, message)
        VALUES (?, ?, ?)
    `;

    db.query(
        query,
        [chatId, senderId, message.trim()],
        (err, result) => {
            if (err) {
                console.error("Send message error:", err.message);

                return res.status(500).json({
                    success: false,
                    message: "Unable to send message"
                });
            }

            res.status(201).json({
                success: true,
                message: "Message sent successfully",
                messageId: result.insertId
            });
        }
    );
};

// Get chat messages
const getMessages = (req, res) => {
    const { chatId } = req.params;

    const query = `
        SELECT
            id,
            chat_id,
            sender_id,
            message,
            created_at
        FROM messages
        WHERE chat_id = ?
        ORDER BY created_at ASC
    `;

    db.query(query, [chatId], (err, results) => {
        if (err) {
            console.error("Get messages error:", err.message);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch messages"
            });
        }

        res.json({
            success: true,
            messages: results
        });
    });
};

module.exports = {
    sendMessage,
    getMessages
};
