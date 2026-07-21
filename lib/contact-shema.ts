import { z } from "zod"

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().min(6, "Please enter a valid phone").max(30),
  location: z
    .string()
    .trim()
    .min(2, "Please enter your location or postcode")
    .max(120),
  service: z.string().min(1, "Please choose a service"),
  message: z.string().trim().min(10, "Please share a little more").max(1500),
})

export type ContactFormState = z.infer<typeof contactSchema>
export type ContactErrors = Partial<Record<keyof ContactFormState, string>>
