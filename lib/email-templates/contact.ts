interface ContactEmailData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export function generateContactEmailHTML(data: ContactEmailData): string {
  const timestamp = new Date().toLocaleString("en-US", {
    dateStyle: "full",
    timeStyle: "long",
  });

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Contact Form Submission</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
      <table role="presentation" style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 40px 0;">
            <table role="presentation" style="width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <!-- Header -->
              <tr>
                <td style="background-color: #CC3F27; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
                  <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: bold;">
                    New Contact Form Submission
                  </h1>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td style="padding: 40px 30px;">
                  <p style="margin: 0 0 20px 0; color: #666666; font-size: 14px;">
                    You have received a new contact form submission from your website.
                  </p>
                  
                  <!-- Full Name -->
                  <table role="presentation" style="width: 100%; margin-bottom: 20px;">
                    <tr>
                      <td style="padding: 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 12px; font-weight: bold; text-transform: uppercase;">
                          Full Name
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 16px;">
                          ${data.fullName}
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Email -->
                  <table role="presentation" style="width: 100%; margin-bottom: 20px;">
                    <tr>
                      <td style="padding: 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 12px; font-weight: bold; text-transform: uppercase;">
                          Email Address
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 16px;">
                          <a href="mailto:${data.email}" style="color: #CC3F27; text-decoration: none;">
                            ${data.email}
                          </a>
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Subject -->
                  <table role="presentation" style="width: 100%; margin-bottom: 20px;">
                    <tr>
                      <td style="padding: 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 12px; font-weight: bold; text-transform: uppercase;">
                          Subject
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 16px;">
                          ${data.subject}
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Message -->
                  <table role="presentation" style="width: 100%; margin-bottom: 20px;">
                    <tr>
                      <td style="padding: 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 10px 0; color: #CC3F27; font-size: 12px; font-weight: bold; text-transform: uppercase;">
                          Message
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 16px; line-height: 1.6; white-space: pre-wrap;">
                          ${data.message}
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="padding: 20px 30px; background-color: #f9f9f9; border-radius: 0 0 8px 8px; border-top: 1px solid #e0e0e0;">
                  <p style="margin: 0; color: #999999; font-size: 12px; text-align: center;">
                    Submitted on ${timestamp}
                  </p>
                  <p style="margin: 10px 0 0 0; color: #999999; font-size: 12px; text-align: center;">
                    This email was sent from the Shiv Heat Tech contact form
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}
