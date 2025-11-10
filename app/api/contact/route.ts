import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";
import { checkRateLimit } from "@/lib/rate-limiter";
import { sendEmail } from "@/lib/email";
import { generateContactEmailHTML } from "@/lib/email-templates/contact";

export async function POST(request: NextRequest) {
  try {
    // Extract client IP address for rate limiting
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || 
               request.headers.get("x-real-ip") || 
               "unknown";

    // Check rate limit
    const rateLimitResult = checkRateLimit(ip, "contact");
    
    if (!rateLimitResult.allowed) {
      const resetTime = rateLimitResult.resetTime.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
      
      console.warn(`Rate limit exceeded for IP ${ip} on /api/contact`);
      
      return NextResponse.json(
        {
          success: false,
          message: `Too many requests. Please try again after ${resetTime}.`,
          error: "Rate limit exceeded",
        },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const validationResult = contactSchema.safeParse(body);

    if (!validationResult.success) {
      const errors = validationResult.error.errors.map((err) => err.message).join(", ");
      
      console.warn(`Validation failed for /api/contact: ${errors}`);
      
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          error: errors,
        },
        { status: 400 }
      );
    }

    const formData = validationResult.data;

    // Generate email HTML using contact template
    const emailHTML = generateContactEmailHTML({
      fullName: formData.fullName,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
    });

    // Send email to admin
    const adminEmail = process.env.CONTACT_ADMIN_EMAIL || "neerajbachani2003@gmail.com";
    
    await sendEmail({
      to: adminEmail,
      subject: `Contact Form: ${formData.subject}`,
      html: emailHTML,
    });

    console.log(`Contact form email sent successfully from ${formData.email} to ${adminEmail}`);

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been sent successfully. We'll get back to you soon!",
      },
      { status: 200 }
    );
    
  } catch (error) {
    console.error("Error processing contact form submission:", error);
    
    // Return generic error message without exposing internal details
    return NextResponse.json(
      {
        success: false,
        message: "Failed to send message. Please try again later.",
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}
