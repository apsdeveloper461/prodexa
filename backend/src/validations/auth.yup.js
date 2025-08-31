import * as yup from "yup";

export const registerSchema = yup.object({
  fullName: yup.string().trim().max(120).required("Full name is required"),
  email: yup
    .string()
    .trim()
    .email("Valid email is required")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 chars")
    .max(100, "Password must be at most 100 chars")
    .matches(/[A-Za-z]/, "Password must contain letters")
    .required("Password is required"),
});

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Valid email is required")
    .required("Email is required"),
  password: yup.string().required("Password is required"),
});

export const forgotSchema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Valid email is required")
    .required("Email is required"),
});

export const resetSchema = yup.object({
  token: yup.string().required("Token is required"),
  newPassword: yup
    .string()
    .min(6, "Password must be at least 6 chars")
    .max(100, "Password must be at most 100 chars")
    .matches(/[A-Za-z]/, "Password must contain letters")
    .required("New password is required"),
});


export const profileUpdateSchema = yup.object({
  fullName: yup.string().trim().max(120).optional(),
  avatarUrl: yup.string().url("Invalid URL").optional(),
});
