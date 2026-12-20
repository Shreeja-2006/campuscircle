
USE campuscircle_db;

-- 1. Students
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    college VARCHAR(150),
    course VARCHAR(100),
    year_of_study INT,
    bio TEXT,
    interests TEXT,
    skills TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Connections
CREATE TABLE connections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES students(id),
    FOREIGN KEY (receiver_id) REFERENCES students(id)
);

-- 3. Events
CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    event_date DATETIME,
    location VARCHAR(200),
    event_link VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Event attendance
CREATE TABLE event_attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    event_id INT NOT NULL,
    attendance_status ENUM('registered', 'attended', 'cancelled')
        DEFAULT 'registered',
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (event_id) REFERENCES events(id),
    UNIQUE (student_id, event_id)
);

-- 5. Chats
CREATE TABLE chats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student1_id INT NOT NULL,
    student2_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student1_id) REFERENCES students(id),
    FOREIGN KEY (student2_id) REFERENCES students(id)
);

-- 6. Messages
CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chat_id INT NOT NULL,
    sender_id INT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (chat_id) REFERENCES chats(id),
    FOREIGN KEY (sender_id) REFERENCES students(id)
);

-- MOCK STUDENT DATA
INSERT INTO students
(name, email, college, course, year_of_study, bio, interests, skills)
VALUES
('Gowri', 'gowri@example.com', 'KL University', 'CSE', 3,
 'Interested in technology and collaboration',
 'AI, Coding, Music', 'Java, React'),

('Ananya', 'ananya@example.com', 'KL University', 'CSE', 3,
 'AI enthusiast and hackathon participant',
 'AI, Hackathons, Reading', 'Python, ML'),

('Rahul', 'rahul@example.com', 'KL University', 'CSE', 3,
 'Full-stack developer',
 'Web Development, AI, Gaming', 'React, Node.js'),

('Priya', 'priya@example.com', 'KL University', 'CSE', 2,
 'Creative designer and developer',
 'Design, Music, Web Development', 'Figma, JavaScript');

-- MOCK CONNECTIONS
INSERT INTO connections (sender_id, receiver_id, status)
VALUES
(1, 2, 'accepted'),
(1, 3, 'pending'),
(2, 4, 'accepted');

-- MOCK EVENTS
INSERT INTO events
(title, description, event_date, location, event_link)
VALUES
('AI Innovation Workshop',
 'Learn about practical applications of AI.',
 '2027-01-15 10:00:00',
 'KL University',
 'https://studenttribe.in/'),

('Hackathon 2027',
 'Build innovative solutions with a team.',
 '2027-01-20 09:00:00',
 'KL University',
 'https://studenttribe.in/');

-- MOCK ATTENDANCE
INSERT INTO event_attendance
(student_id, event_id, attendance_status)
VALUES
(1, 1, 'attended'),
(2, 1, 'attended'),
(3, 1, 'registered'),
(1, 2, 'registered'),
(3, 2, 'attended');

-- MOCK CHAT
INSERT INTO chats (student1_id, student2_id)
VALUES (1, 2);

-- MOCK MESSAGES
INSERT INTO messages (chat_id, sender_id, message)
VALUES
(1, 1, 'Hey Ananya! How was the AI workshop?'),
(1, 2, 'It was really interesting! I enjoyed the AI demos.');
