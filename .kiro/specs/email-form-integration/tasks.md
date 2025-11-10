# Implementation Plan

- [x] 1. Install dependencies and create environment configuration





  - Install nodemailer package using npm
  - Create `.env.local` file with email configuration variables
  - Add `.env.local` to `.gitignore` if not already present
  - Create `.env.example` file with placeholder values for documentation
  - _Requirements: 5.1, 5.2, 5.3_

- [x] 2. Create validation schemas for form data




  - [x] 2.1 Create contact form validation schema


    - Create `lib/validations/contact.ts` file
    - Define Zod schema for contact form with fullName, email, subject, and message fields
    - Add validation rules for minimum lengths and email format
    - Export schema and TypeScript type
    - _Requirements: 6.1, 6.3_
  
  - [x] 2.2 Create quote form validation schema


    - Create `lib/validations/quote.ts` file
    - Define Zod schema for quote form with all product and company fields
    - Add validation rules for required fields and email format
    - Export schema and TypeScript type
    - _Requirements: 6.2, 6.3_

- [x] 3. Implement rate limiting utility





  - Create `lib/rate-limiter.ts` file
  - Implement in-memory Map-based rate limiter with 5 requests per hour per IP
  - Create function to check rate limits and return allowed/remaining/resetTime
  - Implement automatic cleanup of expired entries
  - Export rate limit checking function
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [x] 4. Create email service and templates




  - [x] 4.1 Create Nodemailer email service


    - Create `lib/email.ts` file
    - Configure Nodemailer transporter with Gmail SMTP settings
    - Implement sendEmail function that accepts to, subject, and html parameters
    - Add environment variable validation for email credentials
    - Add error handling for SMTP connection failures
    - _Requirements: 5.1, 5.4, 5.5, 8.1, 8.4_
  
  - [x] 4.2 Create contact email HTML template


    - Create `lib/email-templates/contact.ts` file
    - Implement function to generate professional HTML email with contact form data
    - Include all form fields (fullName, email, subject, message) with clear labels
    - Add timestamp to email template
    - Use company branding colors (#CC3F27) in template styling
    - _Requirements: 2.2, 2.3, 2.4_
  


  - [x] 4.3 Create quote email HTML template





    - Create `lib/email-templates/quote.ts` file
    - Implement function to generate professional HTML email with quote form data
    - Include product information section with all product fields
    - Include company information section with all company fields
    - Add timestamp to email template
    - Use company branding colors (#CC3F27) in template styling
    - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [x] 5. Create API route for contact form





  - Create `app/api/contact/route.ts` file
  - Implement POST handler that accepts contact form data
  - Validate request body using Zod schema
  - Extract client IP address for rate limiting
  - Check rate limit before processing request
  - Generate email HTML using contact template
  - Send email to neerajbachani2003@gmail.com using email service
  - Return appropriate status codes (200, 400, 429, 500) with JSON responses
  - Implement comprehensive error handling and logging
  - _Requirements: 2.1, 2.5, 6.4, 6.5, 7.1, 7.2, 8.1, 8.2, 8.3, 8.5_

- [x] 6. Create API route for quote form





  - Create `app/api/quote/route.ts` file
  - Implement POST handler that accepts quote form data
  - Validate request body using Zod schema
  - Extract client IP address for rate limiting
  - Check rate limit before processing request
  - Generate email HTML using quote template
  - Send email to samenance@gmail.com using email service
  - Return appropriate status codes (200, 400, 429, 500) with JSON responses
  - Implement comprehensive error handling and logging
  - _Requirements: 4.1, 4.5, 6.4, 6.5, 7.1, 7.2, 8.1, 8.2, 8.3, 8.5_

- [x] 7. Update contact page with form handling





  - Update `app/contact/page.tsx` to use React Hook Form
  - Integrate contact validation schema with useForm hook
  - Add form state management with loading, success, and error states
  - Implement form submission handler that calls /api/contact endpoint
  - Add toast notifications using Sonner for success and error messages
  - Implement form reset after successful submission
  - Add loading state to submit button during API call
  - Display validation errors inline below form fields
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [x] 8. Update quote page with form handling







  - Update `app/quote/page.tsx` to use React Hook Form
  - Integrate quote validation schema with useForm hook
  - Add form state management with loading, success, and error states
  - Implement form submission handler that calls /api/quote endpoint
  - Add toast notifications using Sonner for success and error messages
  - Implement form reset after successful submission
  - Add loading state to submit button during API call
  - Display validation errors inline below form fields
  - Handle sizeType state integration with React Hook Form
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ]* 9. Create documentation and setup guide
  - Create `docs/email-setup.md` with Gmail SMTP configuration instructions
  - Document how to generate Gmail app-specific password
  - Document environment variable setup process
  - Add troubleshooting section for common email sending issues
  - Document rate limiting behavior and configuration
  - _Requirements: 5.3_
