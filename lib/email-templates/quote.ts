interface QuoteEmailData {
  // Product Information
  steelGrade: string;
  sizeType: string;
  hardnessRequired: string;
  quantity: string;
  weightPerPiece: string;
  totalWeight: string;
  
  // Company Information
  companyName: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
  message?: string;
}

export function generateQuoteEmailHTML(data: QuoteEmailData): string {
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
      <title>Quote Request Submission</title>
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
                    New Quote Request
                  </h1>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td style="padding: 40px 30px;">
                  <p style="margin: 0 0 30px 0; color: #666666; font-size: 14px;">
                    You have received a new quote request from your website.
                  </p>
                  
                  <!-- Product Information Section -->
                  <h2 style="margin: 0 0 20px 0; color: #CC3F27; font-size: 18px; font-weight: bold; border-bottom: 2px solid #CC3F27; padding-bottom: 10px;">
                    Product Information
                  </h2>
                  
                  <!-- Steel Grade -->
                  <table role="presentation" style="width: 100%; margin-bottom: 15px;">
                    <tr>
                      <td style="padding: 12px 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                          Steel Grade
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 15px;">
                          ${data.steelGrade}
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Size Type -->
                  <table role="presentation" style="width: 100%; margin-bottom: 15px;">
                    <tr>
                      <td style="padding: 12px 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                          Size Type
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 15px; text-transform: capitalize;">
                          ${data.sizeType}
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Hardness Required -->
                  <table role="presentation" style="width: 100%; margin-bottom: 15px;">
                    <tr>
                      <td style="padding: 12px 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                          Hardness Required
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 15px;">
                          ${data.hardnessRequired}
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Quantity -->
                  <table role="presentation" style="width: 100%; margin-bottom: 15px;">
                    <tr>
                      <td style="padding: 12px 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                          Quantity
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 15px;">
                          ${data.quantity}
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Weight Per Piece -->
                  <table role="presentation" style="width: 100%; margin-bottom: 15px;">
                    <tr>
                      <td style="padding: 12px 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                          Weight Per Piece
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 15px;">
                          ${data.weightPerPiece}
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Total Weight -->
                  <table role="presentation" style="width: 100%; margin-bottom: 30px;">
                    <tr>
                      <td style="padding: 12px 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                          Total Weight
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 15px;">
                          ${data.totalWeight}
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Company Information Section -->
                  <h2 style="margin: 0 0 20px 0; color: #CC3F27; font-size: 18px; font-weight: bold; border-bottom: 2px solid #CC3F27; padding-bottom: 10px;">
                    Company Information
                  </h2>
                  
                  <!-- Company Name -->
                  <table role="presentation" style="width: 100%; margin-bottom: 15px;">
                    <tr>
                      <td style="padding: 12px 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                          Company Name
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 15px;">
                          ${data.companyName}
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Contact Person -->
                  <table role="presentation" style="width: 100%; margin-bottom: 15px;">
                    <tr>
                      <td style="padding: 12px 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                          Contact Person
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 15px;">
                          ${data.contactPerson}
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Contact Number -->
                  <table role="presentation" style="width: 100%; margin-bottom: 15px;">
                    <tr>
                      <td style="padding: 12px 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                          Contact Number
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 15px;">
                          <a href="tel:${data.contactNumber}" style="color: #CC3F27; text-decoration: none;">
                            ${data.contactNumber}
                          </a>
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Email -->
                  <table role="presentation" style="width: 100%; margin-bottom: ${data.message ? '15px' : '0'};">
                    <tr>
                      <td style="padding: 12px 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 5px 0; color: #CC3F27; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                          Email Address
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 15px;">
                          <a href="mailto:${data.email}" style="color: #CC3F27; text-decoration: none;">
                            ${data.email}
                          </a>
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  ${data.message ? `
                  <!-- Message -->
                  <table role="presentation" style="width: 100%; margin-bottom: 0;">
                    <tr>
                      <td style="padding: 12px 15px; background-color: #f9f9f9; border-left: 4px solid #CC3F27;">
                        <p style="margin: 0 0 10px 0; color: #CC3F27; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                          Additional Message
                        </p>
                        <p style="margin: 0; color: #333333; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">
                          ${data.message}
                        </p>
                      </td>
                    </tr>
                  </table>
                  ` : ''}
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="padding: 20px 30px; background-color: #f9f9f9; border-radius: 0 0 8px 8px; border-top: 1px solid #e0e0e0;">
                  <p style="margin: 0; color: #999999; font-size: 12px; text-align: center;">
                    Submitted on ${timestamp}
                  </p>
                  <p style="margin: 10px 0 0 0; color: #999999; font-size: 12px; text-align: center;">
                    This email was sent from the Shiv Heat Tech quote request form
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
