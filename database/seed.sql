USE employee_management;

INSERT INTO
    users (
        supabase_user_id,
        employee_id,
        name,
        email,
        role
    )
VALUES (
        'demo-employee-001',
        'EMP001',
        'Rahul Kumar',
        'rahul@example.com',
        'EMPLOYEE'
    ),
    (
        'demo-employee-002',
        'EMP002',
        'Anjali Sharma',
        'anjali@example.com',
        'EMPLOYEE'
    ),
    (
        'demo-admin-001',
        'ADM001',
        'HR Manager',
        'hr@example.com',
        'ADMIN'
    );

INSERT INTO
    employee_profile (
        user_id,
        phone,
        address,
        job_details
    )
VALUES (
        1,
        '9876543210',
        'Bangalore',
        'Software Developer'
    ),
    (
        2,
        '9876543211',
        'Chennai',
        'UI/UX Designer'
    );

INSERT INTO
    attendance (
        user_id,
        date,
        check_in,
        check_out,
        status
    )
VALUES (
        1,
        CURDATE(),
        '09:00:00',
        '17:00:00',
        'PRESENT'
    ),
    (
        2,
        CURDATE(),
        '09:30:00',
        '17:00:00',
        'LATE'
    );

INSERT INTO
    attendance (
        user_id,
        date,
        check_in,
        check_out,
        status
    )
VALUES (
        1,
        CURDATE(),
        '09:00:00',
        '17:00:00',
        'PRESENT'
    ),
    (
        2,
        CURDATE(),
        '09:30:00',
        '17:00:00',
        'LATE'
    );