

CREATE DATABASE IF NOT EXISTS employee_management;

USE employee_management;


CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,

    supabase_user_id VARCHAR(100) NOT NULL UNIQUE,

    employee_id VARCHAR(20) NOT NULL UNIQUE,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(150) NOT NULL UNIQUE,

    role ENUM('EMPLOYEE', 'ADMIN') NOT NULL DEFAULT 'EMPLOYEE',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

-- =========================================================
-- 3. EMPLOYEE PROFILE
-- =========================================================

CREATE TABLE employee_profile (
    user_id INT PRIMARY KEY,

    phone VARCHAR(20),

    address TEXT,

    job_details TEXT,

    profile_picture VARCHAR(255),

    CONSTRAINT fk_profile_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);


-- =========================================================
-- 4. ATTENDANCE
-- =========================================================

CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    date DATE NOT NULL,

    check_in TIME,

    check_out TIME,

    status ENUM(
        'PRESENT',
        'ABSENT',
        'HALF_DAY',
        'LATE',
        'ON_LEAVE'
    ) NOT NULL DEFAULT 'PRESENT',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_attendance_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT unique_user_attendance
        UNIQUE (user_id, date)
);

    -- One attendance record per employee per day
    CONSTRAINT unique_user_attendance
        UNIQUE (user_id, date)
);


-- =========================================================
-- 5. LEAVE REQUEST
-- =========================================================

CREATE TABLE leave_request (
    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    type ENUM(
        'CASUAL',
        'SICK',
        'ANNUAL',
        'MATERNITY',
        'PATERNITY',
        'UNPAID',
        'OTHER'
    ) NOT NULL,

    start_date DATE NOT NULL,

    end_date DATE NOT NULL,

    remarks TEXT,

    status ENUM(
        'PENDING',
        'APPROVED',
        'REJECTED'
    ) NOT NULL DEFAULT 'PENDING',

    admin_comment TEXT,

    approved_by INT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_leave_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_leave_approved_by
        FOREIGN KEY (approved_by)
        REFERENCES users(id)
        ON DELETE SET NULL
        ON UPDATE CASCADE,

    CONSTRAINT check_leave_dates
        CHECK (end_date >= start_date)
);


-- =========================================================
-- 6. PAYROLL
-- =========================================================

CREATE TABLE payroll (
    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    salary DECIMAL(12,2) NOT NULL,

  
    salary_structure JSON,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_payroll_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT check_salary
        CHECK (salary >= 0),

    CONSTRAINT unique_payroll_user
        UNIQUE (user_id)
);


-- =========================================================
-- 7. NOTIFICATIONS
-- =========================================================

CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    title VARCHAR(150) NOT NULL,

    message TEXT NOT NULL,

    type VARCHAR(50),

    is_read BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_notification_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);


-- =========================================================
-- 8. INDEXES
-- =========================================================

-- Attendance
CREATE INDEX idx_attendance_user
    ON attendance(user_id);

CREATE INDEX idx_attendance_date
    ON attendance(date);

CREATE INDEX idx_attendance_status
    ON attendance(status);


-- Leave
CREATE INDEX idx_leave_user
    ON leave_request(user_id);

CREATE INDEX idx_leave_status
    ON leave_request(status);

CREATE INDEX idx_leave_dates
    ON leave_request(start_date, end_date);


-- Payroll
CREATE INDEX idx_payroll_user
    ON payroll(user_id);


-- Notifications
CREATE INDEX idx_notification_user
    ON notifications(user_id);

CREATE INDEX idx_notification_read
    ON notifications(is_read);


-- =========================================================
-- 9. CHECK TABLES
-- =========================================================

SHOW TABLES;


-- =========================================================
-- 10. DESCRIBE TABLES
-- =========================================================

DESCRIBE users;

DESCRIBE employee_profile;

DESCRIBE attendance;

DESCRIBE leave_request;

DESCRIBE payroll;

DESCRIBE notifications;