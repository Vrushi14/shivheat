# Design Document

## Overview

This design implements email notification functionality for the Contact and Quote forms using Next.js 15 App Router API routes with Nodemailer. The solution uses React Hook Form with Zod validation for form handling, server-side email sending via Gmail SMTP, and toast notifications for user feedback.

The architecture follows Next.js best practices with client-side form components, server-side API routes for email processing, and environment-based configuration for security.

## Architecture

### High-Level Architecture

```
┌─────────────────┐
│  Contact Page   │
│  (Client)       │
└────────┬────────┘
         │
         │ POST /api/contact
         ▼
┌─────────────────┐      ┌──────────────┐
│  API Route      │─────▶│  Nodemailer  │
│  /api/contact   │      │  SMTP Client │
└─────────────────┘      └──────┬───────┘
                                 │
                                 ▼
                         ┌──────────────┐
                         │ Gmail SMTP   │
                         │ Server       │
                         └──────────────┘

┌─────────────────┐
│  Quote Page     │
│  (Client)       │
└────────┬────────┘
         │
         │ POST /api/quote
         ▼
┌─────────────────┐      ┌──────────────┐
│  API Route      │─────▶│  Nodemailer  │
│  /api/quote     │      │  SMTP Client │
└─────────────────┘      └──────┬───────┘
                                 │
                                 ▼
                         ┌──────────────┐
                         │ Gmail SMTP   │
                         │ Server       │
                         └──────────────┘
```

### Technology Stack

- **Frontend**: React 19, Next.js 15, TypeScript
- **Form Management**: React Hook Form with Zod validation
- **Email Service**: Nodemailer with Gmail SMTP
- **UI Feedback**: Sonner (toast notifications)
- **Styling**: Tailwind CSS with Framer Motion

## Components and Interfaces

### 1. Form Components

#### Contact Form Component (`app/contact/page.tsx`)

**State Management:**
```typescript
interface ContactFormData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}
```

**Key Features:**
- React Hook Form integration with Zod schema validation
- Loading state during submission
- Toast notifications for success/error feedback
- Form reset on successful submission
- Client-side validation before API call

#### Quote Form Component (`app/quote/page.tsx`)

**State Management:**
```typescript
interface QuoteFormData {
  // Product Information
  steelGrade: string;
  sizeType: "round" | "linear";
  hardnessRequired: string;
  quantity: string;
  weightPerPiece: string;
  totalWeight: string;
  
  // Company Information
  companyName: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
  message: string;
}
```

**Key Features:**
- React Hook Form integration with Zod schema validation
- Toggle between "round" and "linear" size types
- Loading state during submission
- Toast notifications for success/error feedback
- Form reset on successful submission
- Client-side validation before API call

### 2. API Routes

#### Contact API Route (`app/api/contact/route.ts`)

**Request Interface:**
```typescript
interface ContactRequest {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}
```

**Response Interface:**
```typescript
interface ApiResponse {
  success: boolean;
  message: string;
  error?: string;
}
```

**Responsibilities:**
- Validate request body
- Validate email format
- Check rate limits
- Send email via Nodemailer
- Return appropriate HTTP status codes

#### Quote API Route (`app/api/quote/route.ts`)

**Request Interface:**
```typescript
interface QuoteRequest {
  steelGrade: string;
  sizeType: string;
  hardnessRequired: string;
  quantity: string;
  weightPerPiece: string;
  totalWeight: string;
  companyName: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
  message: string;
}
```

**Response Interface:**
```typescript
interface ApiResponse {
  success: boolean;
  message: string;
  error?: string;
}
```

**Responsibilities:**
- Validate request body
- Validate email format
- Check rate limits
- Send email via Nodemailer
- Return appropriate HTTP status codes

### 3. Email Service

#### Email Configuration (`lib/email.ts`)

**Nodemailer Transport Configuration:**
```typescript
interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}
```

**Email Sending Function:**
```typescript
interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
}

async function sendEmail(params: SendEmailParams): Promise<void>
```

**Responsibilities:**
- Create and configure Nodemailer transporter
- Validate environment variables
- Send emails with HTML templates
- Handle SMTP errors

### 4. Email Templates

#### Contact Email Template (`lib/email-templates/contact.ts`)

**Template Function:**
```typescript
interface ContactEmailData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

function generateContactEmailHTML(data: ContactEmailData): string
```

**Template Structure:**
- Professional HTML layout
- Company branding colors (#CC3F27)
- Clear field labels and values
- Timestamp information
- Responsive design

#### Quote Email Template (`lib/email-templates/quote.ts`)

**Template Function:**
```typescript
interface QuoteEmailData {
  steelGrade: string;
  sizeType: string;
  hardnessRequired: string;
  quantity: string;
  weightPerPiece: string;
  totalWeight: string;
  companyName: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
  message: string;
  timestamp: string;
}

function generateQuoteEmailHTML(data: QuoteEmailData): string
```

**Template Structure:**
- Professional HTML layout
- Company branding colors (#CC3F27)
- Separated sections for Product and Company information
- Clear field labels and values
- Timestamp information
- Responsive design

### 5. Rate Limiting

#### Rate Limiter (`lib/rate-limiter.ts`)

**Interface:**
```typescript
interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetTime: Date;
}

function checkRateLimit(ip: string, endpoint: string): RateLimitResult
```

**Implementation Strategy:**
- In-memory Map storage for rate limit tracking
- 5 requests per IP per hour per endpoint
- Automatic cleanup of expired entries
- Separate limits for contact and quote endpoints

**Data Structure:**
```typescript
interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();
```

### 6. Validation Schemas

#### Contact Form Schema (`lib/validations/contact.ts`)

```typescript
const contactSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
```

#### Quote Form Schema (`lib/validations/quote.ts`)

```typescript
const quoteSchema = z.object({
  steelGrade: z.string().min(1, "Steel grade is required"),
  sizeType: z.enum(["round", "linear"]),
  hardnessRequired: z.string().min(1, "Hardness is required"),
  quantity: z.string().min(1, "Quantity is required"),
  weightPerPiece: z.string().min(1, "Weight per piece is required"),
  totalWeight: z.string().min(1, "Total weight is required"),
  companyName: z.string().min(2, "Company name is required"),
  contactPerson: z.string().min(2, "Contact person is required"),
  contactNumber: z.string().min(10, "Valid contact number is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().optional(),
});
```

## Data Models

### Environment Variables

```typescript
// .env.local
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
CONTACT_ADMIN_EMAIL=neerajbachani2003@gmail.com
QUOTE_ADMIN_EMAIL=samenance@gmail.com
```

### API Request/Response Flow

#### Contact Form Flow

1. User fills out contact form
2. Client validates using Zod schema
3. POST request to `/api/contact` with form data
4. Server validates request body
5. Server checks rate limit for IP
6. Server generates email HTML from template
7. Server sends email via Nodemailer
8. Server returns success/error response
9. Client displays toast notification
10. Client resets form on success

#### Quote Form Flow

1. User fills out quote form
2. Client validates using Zod schema
3. POST request to `/api/quote` with form data
4. Server validates request body
5. Server checks rate limit for IP
6. Server generates email HTML from template
7. Server sends email via Nodemailer
8. Server returns success/error response
9. Client displays toast notification
10. Client resets form on success

## Error Handling

### Client-Side Error Handling

**Validation Errors:**
- Display inline error messages below form fields
- Prevent form submission until all fields are valid
- Use Zod error messages for user feedback

**Network Errors:**
- Display toast notification with error message
- Keep form data intact for retry
- Provide clear error messaging

**Rate Limit Errors:**
- Display toast notification indicating rate limit exceeded
- Show when user can submit again
- Prevent form submission

### Server-Side Error Handling

**Validation Errors (400):**
```typescript
{
  success: false,
  message: "Validation failed",
  error: "Specific validation error message"
}
```

**Rate Limit Errors (429):**
```typescript
{
  success: false,
  message: "Too many requests. Please try again later.",
  error: "Rate limit exceeded"
}
```

**Server Errors (500):**
```typescript
{
  success: false,
  message: "Failed to send message. Please try again.",
  error: "Internal server error"
}
```

**Email Sending Errors:**
- Log detailed error information server-side
- Return generic error message to client
- Do not expose SMTP credentials or internal details

### Error Logging

- Use `console.error()` for server-side errors
- Include timestamp, endpoint, and error details
- Log rate limit violations
- Log email sending failures with sanitized information

## Testing Strategy

### Unit Testing

**Form Validation:**
- Test Zod schemas with valid data
- Test Zod schemas with invalid data
- Test edge cases (empty strings, special characters)

**Email Template Generation:**
- Test template functions with sample data
- Verify HTML structure and content
- Test with missing optional fields

**Rate Limiter:**
- Test rate limit enforcement
- Test reset time calculation
- Test cleanup of expired entries

### Integration Testing

**API Routes:**
- Test successful email sending
- Test validation error responses
- Test rate limit enforcement
- Test error handling for SMTP failures

**Form Submission:**
- Test complete form submission flow
- Test error handling and user feedback
- Test form reset after successful submission

### Manual Testing

**Email Delivery:**
- Verify emails are received at correct admin addresses
- Verify email formatting and content
- Test with different form data combinations

**User Experience:**
- Test loading states during submission
- Test toast notifications for success/error
- Test form validation feedback
- Test responsive design on mobile devices

### Security Testing

**Input Validation:**
- Test SQL injection attempts
- Test XSS attempts in form fields
- Test email header injection

**Rate Limiting:**
- Test rate limit bypass attempts
- Test concurrent requests from same IP

**Environment Variables:**
- Verify credentials are not exposed in client code
- Verify credentials are not logged

## Security Considerations

### Input Sanitization

- Use Zod validation to enforce data types and formats
- Validate email addresses using standard regex
- Limit field lengths to prevent buffer overflow
- Escape HTML in email templates to prevent XSS

### Rate Limiting

- Implement per-IP rate limiting (5 requests/hour)
- Track rate limits separately for each endpoint
- Return 429 status code when limit exceeded
- Clean up expired rate limit entries

### Environment Variables

- Store all sensitive credentials in `.env.local`
- Never commit `.env.local` to version control
- Use Gmail app-specific passwords instead of account passwords
- Validate environment variables on server startup

### SMTP Security

- Use TLS/STARTTLS for SMTP connections (port 587)
- Never expose SMTP credentials in client code
- Use secure authentication methods
- Handle SMTP errors without exposing credentials

### API Security

- Validate all request bodies on server-side
- Use POST method for form submissions
- Return generic error messages to clients
- Log detailed errors server-side only
- Implement CORS if needed for production

## Performance Considerations

### Client-Side Performance

- Use React Hook Form for efficient form state management
- Debounce validation to reduce re-renders
- Lazy load email templates on server-side only
- Minimize bundle size by tree-shaking unused code

### Server-Side Performance

- Reuse Nodemailer transporter instance
- Implement connection pooling for SMTP
- Use async/await for non-blocking email sending
- Clean up rate limit entries periodically

### Email Delivery

- Use Gmail SMTP for reliable delivery
- Implement retry logic for transient failures
- Set appropriate timeout values
- Monitor email delivery success rates

## Deployment Considerations

### Environment Setup

1. Create Gmail account or use existing account
2. Enable 2-factor authentication on Gmail
3. Generate app-specific password for SMTP
4. Add environment variables to hosting platform
5. Test email delivery in staging environment

### Production Configuration

- Use production Gmail account for SMTP
- Set appropriate rate limits for production traffic
- Enable error monitoring and logging
- Configure email delivery monitoring
- Set up alerts for email sending failures

### Monitoring

- Monitor API endpoint response times
- Track email delivery success/failure rates
- Monitor rate limit violations
- Set up alerts for high error rates
- Log all email sending attempts

## Future Enhancements

### Potential Improvements

1. **Database Storage**: Store form submissions in database for backup
2. **Email Queue**: Implement queue system for high-volume scenarios
3. **Auto-Reply**: Send confirmation emails to users
4. **File Attachments**: Allow users to attach files to quote requests
5. **Email Templates**: Create more sophisticated HTML email templates
6. **Analytics**: Track form submission metrics and conversion rates
7. **Spam Protection**: Add CAPTCHA or honeypot fields
8. **Multi-Language**: Support email templates in multiple languages
9. **Email Preferences**: Allow admins to configure notification preferences
10. **Webhook Integration**: Send form data to CRM or other systems
