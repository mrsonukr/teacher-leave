# Teacher Leave Management System

A simple Flask web application for managing teacher leave requests.

## Features

- Teachers can submit leave requests with their ID and description
- Admins can view all leave requests
- Admins can approve or reject pending requests
- SQLite database for data storage
- Clean and responsive web interface

## Setup

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Run the application:
```bash
python app.py
```

3. Open your browser and go to:
   - Main page: `http://localhost:5000/`
   - Admin panel: `http://localhost:5000/admin`

## Usage

### For Teachers:
1. Go to the main page
2. Enter your Teacher ID
3. Describe your leave request
4. Click "Submit Leave Request"

### For Admins:
1. Go to the admin panel
2. View all leave requests
3. Click "Approve" or "Reject" for pending requests
4. See the status of all requests

## Database

The application automatically creates a SQLite database (`leave_system.db`) with the following table structure:

- `id`: Unique identifier
- `teacher_id`: Teacher's ID
- `description`: Leave request description
- `status`: Request status (pending/approved/rejected)
- `created_at`: Timestamp of request creation

## File Structure

```
teacher-leave/
├── app.py              # Main Flask application
├── requirements.txt    # Python dependencies
├── README.md          # This file
└── templates/         # HTML templates
    ├── index.html     # Teacher leave request form
    └── admin.html     # Admin panel
```
