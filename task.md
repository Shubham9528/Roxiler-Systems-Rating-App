# FullStack Intern Coding Challenge

## Tech Stack

- **Backend:** Any one backend framework:
  - Express.js
  - LoopBack
  - NestJS
- **Database:** PostgreSQL / MySQL
- **Frontend:** React.js

---

## Requirements

We need a web application that allows users to submit ratings for stores registered on the platform.

- Ratings should range from **1 to 5**.
- A **single login system** should be implemented for all users.
- Based on their roles, users will have access to different functionalities after logging in.

### Normal Users

Normal users should be able to sign up on the platform through a registration page.

---

# User Roles

The application should support the following three roles:

1. **System Administrator**
2. **Normal User**
3. **Store Owner**

---

# Functionalities

## 1. System Administrator

The System Administrator should be able to:

### Store and User Management

- Add new stores.
- Add new normal users.
- Add new admin users.

### Dashboard

The administrator should have access to a dashboard displaying:

- Total number of users
- Total number of stores
- Total number of submitted ratings

### Add New Users

The administrator should be able to add new users with the following details:

- Name
- Email
- Password
- Address

### Store Listing

The administrator should be able to view a list of stores with:

- Name
- Email
- Address
- Rating

### User Listing

The administrator should be able to view a list of normal and admin users with:

- Name
- Email
- Address
- Role

### Filtering

The administrator should be able to apply filters to all listings based on:

- Name
- Email
- Address
- Role

### User Details

The administrator should be able to view details of all users, including:

- Name
- Email
- Address
- Role

If the user is a **Store Owner**, their rating should also be displayed.

### Logout

- The administrator should be able to log out of the system.

---

# 2. Normal User

Normal users should have the following functionalities:

### Authentication

- Sign up on the platform.
- Log in to the platform.
- Log out from the system.

### Signup Form

The signup form should contain:

- Name
- Email
- Address
- Password

### Password Management

- Users should be able to update their password after logging in.

### Store Listing

Users should be able to view a list of all registered stores.

### Store Search

Users should be able to search for stores by:

- Name
- Address

### Store Details

Store listings should display:

- Store Name
- Address
- Overall Rating
- User's Submitted Rating
- Option to submit a rating
- Option to modify their submitted rating

### Ratings

- Users can submit ratings for individual stores.
- Ratings must be between **1 and 5**.
- Users should be able to modify their previously submitted rating.

---

# 3. Store Owner

Store Owners should have the following functionalities:

### Authentication

- Log in to the platform.
- Log out from the system.

### Password Management

- Store Owners should be able to update their password after logging in.

### Dashboard

The Store Owner dashboard should provide:

- A list of users who have submitted ratings for their store.
- The average rating of their store.

---

# Form Validations

All forms should implement the following validation rules.

| Field        | Validation                                                                            |
| ------------ | ------------------------------------------------------------------------------------- |
| **Name**     | Minimum 20 characters, maximum 60 characters                                          |
| **Address**  | Maximum 400 characters                                                                |
| **Password** | 8–16 characters, must include at least one uppercase letter and one special character |
| **Email**    | Must follow standard email validation rules                                           |

---

# Additional Notes

### Sorting

All tables should support:

- Ascending sorting
- Descending sorting

Sorting should be available for key fields such as:

- Name
- Email
- Address
- Role
- Rating
- Other relevant fields

### Development Best Practices

Best practices should be followed for both:

- Frontend development
- Backend development

### Database Design

The database schema should adhere to industry-standard best practices, including:

- Proper relationships between entities
- Appropriate primary and foreign keys
- Appropriate constraints
- Data integrity
- Normalization where applicable
- Proper indexing for frequently queried fields

---
