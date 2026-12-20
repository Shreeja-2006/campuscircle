const API_BASE_URL = "http://localhost:5000";

// ================= AI =================

export const getAISuggestions = async (data) => {
    const response = await fetch(
        `${API_BASE_URL}/api/ai/suggestions`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );

    if (!response.ok) {
        throw new Error("Failed to get AI suggestions");
    }

    return await response.json();
};

// ================= CHAT =================

export const sendMessage = async (data) => {
    const response = await fetch(
        `${API_BASE_URL}/api/chat/send`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );

    if (!response.ok) {
        throw new Error("Failed to send message");
    }

    return await response.json();
};

export const getMessages = async (chatId) => {
    const response = await fetch(
        `${API_BASE_URL}/api/chat/${chatId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch messages");
    }

    return await response.json();
};

// ================= CONNECTIONS =================

export const getStudents = async () => {
    const response = await fetch(
        `${API_BASE_URL}/api/connections/students`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch students");
    }

    return await response.json();
};

export const getConnections = async (studentId) => {
    const response = await fetch(
        `${API_BASE_URL}/api/connections/${studentId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch connections");
    }

    return await response.json();
};

export const sendConnectionRequest = async (data) => {
    const response = await fetch(
        `${API_BASE_URL}/api/connections/request`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );

    if (!response.ok) {
        throw new Error("Failed to send connection request");
    }

    return await response.json();
};

export const updateConnectionRequest = async (requestId, data) => {
    const response = await fetch(
        `${API_BASE_URL}/api/connections/request/${requestId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );

    if (!response.ok) {
        throw new Error("Failed to update connection request");
    }

    return await response.json();
};

// ================= ACTIVITIES / EVENTS =================

export const getEvents = async () => {
    const response = await fetch(
        `${API_BASE_URL}/api/events`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch events");
    }

    return await response.json();
};

export const registerEvent = async (data) => {
    const response = await fetch(
        `${API_BASE_URL}/api/events/register`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );

    if (!response.ok) {
        throw new Error("Failed to register for event");
    }

    return await response.json();
};

export const getStudentEvents = async (studentId) => {
    const response = await fetch(
        `${API_BASE_URL}/api/events/student/${studentId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch student events");
    }

    return await response.json();
};

export const getSharedEvents = async (studentId) => {
    const response = await fetch(
        `${API_BASE_URL}/api/events/shared/${studentId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch shared activities");
    }

    return await response.json();
};

// ================= REWARDS =================

export const getStudentRewards = async (studentId) => {
    const response = await fetch(
        `${API_BASE_URL}/api/rewards/${studentId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch rewards");
    }

    return await response.json();
};

// ================= STUDENT PROFILE =================

export const getStudentProfile = async (studentId) => {
    const response = await fetch(
        `${API_BASE_URL}/api/students/${studentId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch profile");
    }

    return await response.json();
};