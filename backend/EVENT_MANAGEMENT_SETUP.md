# Event Management System - Setup Guide

## Overview
A complete Laravel-based Event Management System that allows users to create, manage, and participate in events with email notifications.

## Features
- ✅ User Authentication (Registration, Login, Logout)
- ✅ Event CRUD Operations (Create, Read, Update, Delete)
- ✅ Event Participation System
- ✅ User Dashboard
- ✅ Email Notifications
- ✅ Responsive Design
- ✅ Database Management

## Prerequisites
- PHP 8.2 or higher
- Composer
- MySQL (XAMPP)
- Laravel 12.x

## Installation Steps

### 1. Database Setup (XAMPP)
1. Start XAMPP and ensure MySQL is running
2. Create a new database named `event_management`
3. Update your `.env` file with the following database configuration:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=event_management
DB_USERNAME=root
DB_PASSWORD=
```

### 2. Install Dependencies
```bash
composer install
```

### 3. Generate Application Key
```bash
php artisan key:generate
```

### 4. Run Migrations
```bash
php artisan migrate
```

### 5. Seed Sample Data
```bash
php artisan db:seed --class=EventSeeder
```

### 6. Create Storage Link
```bash
php artisan storage:link
```

### 7. Start the Development Server
```bash
php artisan serve
```

The application will be available at `http://localhost:8000`

## Sample Data
The seeder creates:
- 3 sample users (john@example.com, jane@example.com, mike@example.com)
- 3 sample events
- Event participants relationships
- All passwords are set to "password"

## Project Structure

### Models
- `User` - User management with event relationships
- `Event` - Event management with CRUD operations
- `EventParticipant` - Event participation tracking

### Controllers
- `AuthController` - Authentication (login, register, logout)
- `EventController` - Event CRUD operations
- `EventParticipantController` - Participation management

### Views (HTML)
- `resources/views/events/index.html` - Homepage with events listing
- `resources/views/events/dashboard.html` - User dashboard
- `resources/views/events/create.html` - Event creation form
- `resources/views/auth/login.html` - Login page
- `resources/views/auth/register.html` - Registration page
- `resources/views/emails/event-notification.html` - Email template

### Routes
- `/` - Homepage
- `/events` - Events listing
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - User dashboard
- `/events/create` - Create event
- `/events/{id}` - View event details

## Features Implemented

### Authentication System
- User registration with validation
- Login/logout functionality
- Session management
- Password hashing

### Event Management
- Create events with name, description, date, location, and image
- Edit and delete events (only by creator)
- View event details
- Event listing with pagination

### Participation System
- Register for events
- Unregister from events
- View participants (for event creators)
- Update participant status

### Email Notifications
- Event creation notifications
- Event update notifications
- Participant registration notifications
- Status update notifications

### Responsive Design
- Bootstrap 5 integration
- Mobile-friendly design
- Modern UI with gradients and animations
- Font Awesome icons

## Database Schema

### Users Table
- id, name, email, password, timestamps

### Events Table
- id, name, description, event_date, location, image, user_id, timestamps

### Event Participants Table
- id, event_id, user_id, status, timestamps

## Usage

### For Users
1. Register an account
2. Login to access dashboard
3. Create events or join existing ones
4. Manage your events and participation

### For Administrators
- All users can create and manage events
- View all events and participants
- Send email notifications

## Email Configuration
Update your `.env` file for email settings:
```env
MAIL_MAILER=smtp
MAIL_HOST=your-smtp-host
MAIL_PORT=587
MAIL_USERNAME=your-email
MAIL_PASSWORD=your-password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=your-email@example.com
MAIL_FROM_NAME="Event Management System"
```

## Troubleshooting

### Common Issues
1. **Database Connection Error**: Ensure XAMPP MySQL is running and database exists
2. **Storage Link Error**: Run `php artisan storage:link`
3. **Permission Issues**: Ensure proper file permissions on storage directory
4. **Email Not Sending**: Check email configuration in `.env`

### Development Tips
- Use `php artisan tinker` to interact with the database
- Check logs in `storage/logs/laravel.log`
- Use `php artisan route:list` to see all routes
- Use `php artisan migrate:status` to check migration status

## Next Steps
- Implement real-time notifications
- Add event categories
- Implement event search and filtering
- Add event capacity limits
- Implement event reminders
- Add social media integration

## Support
For issues or questions, check the Laravel documentation or create an issue in the project repository.

