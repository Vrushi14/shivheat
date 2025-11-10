import { NextRequest, NextResponse } from "next/server";
import { quoteSchema } from "@/lib/validations/quote";
import { checkRateLimit } from "@/lib/rate-limiter";
import { sendEmail } from "@/lib/email";
import { generateQuoteEmailHTML } from "@/lib/email-templates/quote";

export async function POST(request: NextRequest) {
  try {
    // Extract client IP address for rate limiting
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || 
               request.headers.get("x-real-ip") || 
               "unknown";

    // Check rate limit
    const rateLimitResult = checkRateLimit(ip, "quote");
    
    if (!rateLimitResult.allowed) {
      const resetTime = rateLimitResult.resetTime.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
      
      console.warn(`Rate limit exceeded for IP ${ip} on /api/quote`);
      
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
    const validationResult = quoteSchema.safeParse(body);

    if (!validationResult.success) {
      const errors = validationResult.error.errors.map((err) => err.message).join(", ");
      
      console.warn(`Validation failed for /api/quote: ${errors}`);
      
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

    // Generate email HTML using quote template
    const emailHTML = generateQuoteEmailHTML({
      steelGrade: formData.steelGrade,
      sizeType: formData.sizeType,
      hardnessRequired: formData.hardnessRequired,
      quantity: formData.quantity,
      weightPerPiece: formData.weightPerPiece,
      totalWeight: formData.totalWeight,
      companyName: formData.companyName,
      contactPerson: formData.contactPerson,
      contactNumber: formData.contactNumber,
      email: formData.email,
      message: formData.message,
    });

    // Send email to admin
    const adminEmail = process.env.QUOTE_ADMIN_EMAIL || "samenance@gmail.com";
    
    await sendEmail({
      to: adminEmail,
      subject: `Quote Request: ${formData.steelGrade} - ${formData.companyName}`,
      html: emailHTML,
    });

    console.log(`Quote form email sent successfully from ${formData.email} to ${adminEmail}`);

    return NextResponse.json(
      {
        success: true,
        message: "Your quote request has been sent successfully. We'll get back to you soon!",
      },
      { status: 200 }
    );
    
  } catch (error) {
    console.error("Error processing quote form submission:", error);
    
    // Return generic error message without exposing internal details
    return NextResponse.json(
      {
        success: false,
        message: "Failed to send quote request. Please try again later.",
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}
