import { z } from "zod";
export const registerSchema = z.object({
  name: z.string().min(3, "Name must be atleast 3 characters "),
  email: z.string().email("invalid email address"),
  password: z.string().min(6, "password must be at least 6 characters"),
});
export const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
export type RegisterFormData = z.infer<typeof registerSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
