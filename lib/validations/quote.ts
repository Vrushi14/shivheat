import { z } from "zod";

export const quoteSchema = z.object({
  // Product Information
  steelGrade: z.string().min(1, "Steel grade is required"),
  sizeType: z.enum(["round", "linear"], {
    errorMap: () => ({ message: "Size type must be either round or linear" }),
  }),
  hardnessRequired: z.string().min(1, "Hardness is required"),
  quantity: z.string().min(1, "Quantity is required"),
  weightPerPiece: z.string().min(1, "Weight per piece is required"),
  totalWeight: z.string().min(1, "Total weight is required"),
  
  // Company Information
  companyName: z.string().min(2, "Company name is required"),
  contactPerson: z.string().min(2, "Contact person is required"),
  contactNumber: z.string().min(10, "Valid contact number is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().optional(),
});

export type QuoteFormData = z.infer<typeof quoteSchema>;
