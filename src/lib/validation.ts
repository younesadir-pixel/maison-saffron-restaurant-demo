import { z } from "zod";
import { MENU_CATEGORIES, RESERVATION_STATUSES } from "./types";

export const TIME_SLOTS = [
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
  "22:30",
] as const;

export const createReservationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone number.")
    .max(25, "Phone number is too long.")
    .regex(/^[+()\d\s-]+$/, "Phone number may only contain digits, spaces, +, -, and parentheses."),
  date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date (YYYY-MM-DD).")
    .refine((value) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selected = new Date(`${value}T00:00:00`);
      return !Number.isNaN(selected.getTime()) && selected >= today;
    }, "Please select today or a future date."),
  time: z
    .string()
    .trim()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Please select a valid reservation time."),
  guests: z.coerce
    .number()
    .int("Guest count must be a whole number.")
    .min(1, "At least 1 guest is required.")
    .max(16, "For parties larger than 16, please contact our private dining team directly."),
  notes: z
    .string()
    .trim()
    .max(500, "Special requests must be 500 characters or fewer.")
    .optional()
    .or(z.literal("")),
});

export type CreateReservationInput = z.infer<typeof createReservationSchema>;

export const updateReservationStatusSchema = z.object({
  status: z.enum(RESERVATION_STATUSES, {
    errorMap: () => ({ message: "Status must be pending, confirmed, or cancelled." }),
  }),
});

export const menuCategoryQuerySchema = z.enum(["All", ...MENU_CATEGORIES]);

export const adminLoginSchema = z.object({
  password: z.string().min(1, "Please enter the admin password or PIN."),
});
