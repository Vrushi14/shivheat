# Requirements Document

## Introduction

This feature implements email notification functionality for two forms in the Shiv Heat Tech website: the Contact form and the Request a Quote form. When users submit these forms, the system shall send email notifications to designated administrators using Nodemailer with Gmail SMTP.

## Glossary

- **Contact Form**: The web form located at `/contact` that allows users to send general inquiries
- **Quote Form**: The web form located at `/quote` that allows users to request product quotes
- **Nodemailer**: The Node.js email sending library used for SMTP communication
- **SMTP**: Simple Mail Transfer Protocol used for sending emails
- **API Route**: Next.js server-side endpoint that handles form submissions
- **Admin Email**: The designated email address that receives form submission notifications
- **Form Validation**: Client-side and server-side checks to ensure data integrity
- **Rate Limiting**: Mechanism to prevent spam by limiting submission frequency

## Requirements

### Requirement 1

**User Story:** As a website visitor, I want to submit the contact form with my information, so that I can reach out to Shiv Heat Tech for inquiries

#### Acceptance Criteria

1. WHEN a user fills out all required fields in the Contact Form, THE Contact Form SHALL enable the submit button
2. WHEN a user submits the Contact Form with valid data, THE Contact Form SHALL display a loading state during submission
3. WHEN the Contact Form submission is successful, THE Contact Form SHALL display a success message to the user
4. IF the Contact Form submission fails, THEN THE Contact Form SHALL display an error message with retry option
5. WHEN the Contact Form is submitted successfully, THE System SHALL clear all form fields

### Requirement 2

**User Story:** As an administrator, I want to receive email notifications when users submit the contact form, so that I can respond to inquiries promptly

#### Acceptance Criteria

1. WHEN a user submits the Contact Form successfully, THE API Route SHALL send an email to neerajbachani2003@gmail.com
2. THE Contact Email SHALL include the user's full name, email address, subject, and message
3. THE Contact Email SHALL include a timestamp of when the form was submitted
4. THE Contact Email SHALL use a professional HTML template with clear formatting
5. IF the email sending fails, THEN THE API Route SHALL log the error and return an appropriate error response

### Requirement 3

**User Story:** As a website visitor, I want to submit the quote request form with product details, so that I can receive pricing information

#### Acceptance Criteria

1. WHEN a user fills out all required fields in the Quote Form, THE Quote Form SHALL enable the submit button
2. WHEN a user submits the Quote Form with valid data, THE Quote Form SHALL display a loading state during submission
3. WHEN the Quote Form submission is successful, THE Quote Form SHALL display a success message to the user
4. IF the Quote Form submission fails, THEN THE Quote Form SHALL display an error message with retry option
5. WHEN the Quote Form is submitted successfully, THE System SHALL clear all form fields

### Requirement 4

**User Story:** As an administrator, I want to receive email notifications when users submit quote requests, so that I can provide pricing information

#### Acceptance Criteria

1. WHEN a user submits the Quote Form successfully, THE API Route SHALL send an email to samenance@gmail.com
2. THE Quote Email SHALL include all product information fields (steel grade, size, hardness, quantity, weight, total weight)
3. THE Quote Email SHALL include all company information fields (company name, contact person, contact number, email, message)
4. THE Quote Email SHALL include a timestamp of when the form was submitted
5. THE Quote Email SHALL use a professional HTML template with clear formatting

### Requirement 5

**User Story:** As a system administrator, I want email credentials stored securely, so that sensitive information is protected

#### Acceptance Criteria

1. THE System SHALL store all email credentials in environment variables
2. THE System SHALL NOT expose email credentials in client-side code
3. THE System SHALL use Gmail app-specific passwords instead of regular passwords
4. THE System SHALL validate that all required environment variables are present before sending emails
5. IF required environment variables are missing, THEN THE API Route SHALL return an error response

### Requirement 6

**User Story:** As a system administrator, I want form submissions validated on both client and server, so that only valid data is processed

#### Acceptance Criteria

1. THE Contact Form SHALL validate that full name, email, subject, and message fields are not empty
2. THE Quote Form SHALL validate that all required product and company fields are not empty
3. THE API Route SHALL validate email format using a standard email regex pattern
4. THE API Route SHALL validate that required fields are present in the request body
5. IF validation fails, THEN THE API Route SHALL return a 400 status code with validation error details

### Requirement 7

**User Story:** As a system administrator, I want rate limiting on form submissions, so that spam and abuse are prevented

#### Acceptance Criteria

1. THE API Route SHALL limit submissions to a maximum of 5 requests per IP address per hour
2. WHEN the rate limit is exceeded, THE API Route SHALL return a 429 status code
3. THE Rate Limit Response SHALL include a message indicating when the user can submit again
4. THE System SHALL track rate limits using in-memory storage or a simple file-based approach
5. THE System SHALL reset rate limit counters after the time window expires

### Requirement 8

**User Story:** As a developer, I want comprehensive error handling, so that issues can be diagnosed and resolved quickly

#### Acceptance Criteria

1. THE API Route SHALL catch all errors during email sending
2. THE API Route SHALL log errors with sufficient detail for debugging
3. THE API Route SHALL return user-friendly error messages without exposing system details
4. IF SMTP connection fails, THEN THE API Route SHALL return a 500 status code with a generic error message
5. THE System SHALL distinguish between validation errors (400), rate limit errors (429), and server errors (500)
