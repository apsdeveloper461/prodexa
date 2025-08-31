// Auth integration service for backend API
export class Auth {
  // Static baseUrl helper
  private static getBaseUrl(baseUrl?: string) {
    return baseUrl || process.env.NEXT_PUBLIC_API_URL || "";
  }

  // Static registerUser
  static async registerUser(
    data: { fullName: string; email: string; password: string },
    baseUrl?: string
  ) {
    const url = `${Auth.getBaseUrl(baseUrl)}/auth/register`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.status === 201)
      return {
        success: true,
        message: "Verification email sent.",
      };
    if (res.status === 409)
      return {
        success: false,
        message: "Email already in use.",
      };
      const result = await res.json();
      console.log(result)
    if (res.status === 422)
      return {
        success: false,
        message: "Validation error.",
        details: result
      };
    return { success: false, message: result.message || "Unknown error." };
  }

  // Static login
  static async login(
    data: { email: string; password: string },
    baseUrl?: string
  ) {
    const url = `${Auth.getBaseUrl(baseUrl)}/auth/login`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
    if (res.status === 200)
      return {
        success: true,
        message: "Login successful."
      };
    if (res.status === 401)
      return {
        success: false,
        message: "Invalid credentials."
      };
    if (res.status === 403)
      return {
        success: false,
        message: "Email not verified. Verification link re-sent."
      };
      const result = await res.json();
      console.log(result);
    if (res.status === 422)
      return {
        success: false,
        message: "Validation error.",
        details: result
      };
    return { success: false, message: result.message || "Unknown error." };
  }

  // Static verifyEmail
  static async verifyEmail(token: string, baseUrl?: string) {
    const url = `${Auth.getBaseUrl(
      baseUrl
    )}/auth/verify-email?token=${encodeURIComponent(token)}`;
    const res = await fetch(url);
    if (res.status === 302)
      return {
        success: true,
        message: "Redirecting to verified page.",
        status: res.status,
      };
    if (res.status === 400)
      return {
        success: false,
        message: "Invalid or expired token.",
        status: res.status,
      };
    return { success: false, message: "Unknown error.", status: res.status };
  }

  // Static forgotPassword
  static async forgotPassword(email: string, baseUrl?: string) {
    const url = `${Auth.getBaseUrl(baseUrl)}/auth/forgot-password`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (res.status === 200)
      return {
        success: true,
        message: "Password reset email sent.",
        status: res.status,
      };
    if (res.status === 422)
      return {
        success: false,
        message: "Validation error.",
        details: await res.json(),
        status: res.status,
      };
    return { success: false, message: "Unknown error.", status: res.status };
  }

  // Static resetPassword
  static async resetPassword(
    data: { token: string; newPassword: string },
    baseUrl?: string
  ) {
    const url = `${Auth.getBaseUrl(baseUrl)}/auth/reset-password`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.status === 200)
      return {
        success: true,
        message: "Password updated.",
        status: res.status,
      };
    if (res.status === 400)
      return {
        success: false,
        message: "Invalid or expired token.",
        status: res.status,
      };
    if (res.status === 422)
      return {
        success: false,
        message: "Validation error.",
        details: await res.json(),
        status: res.status,
      };
    return { success: false, message: "Unknown error.", status: res.status };
  }

  // Static signout
  static async signout(baseUrl?: string) {
    const url = `${Auth.getBaseUrl(baseUrl)}/auth/signout`;
    const res = await fetch(url, {
      method: "POST",
      credentials: "include",
    });
    if (res.status === 200)
      return { success: true, message: "Signed out.", status: res.status };
    return { success: false, message: "Unknown error.", status: res.status };
  }

  // Static me
  static async me(baseUrl?: string) {
    const url = `${Auth.getBaseUrl(baseUrl)}/auth/me`;
    const res = await fetch(url, {
      credentials: "include",
    });
    if (res.status === 200)
      return { success: true, user: await res.json(), status: res.status };
    if (res.status === 401)
      return { success: false, message: "Unauthorized.", status: res.status };
    return { success: false, message: "Unknown error.", status: res.status };
  }
  private baseUrl: string;

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || process.env.NEXT_PUBLIC_API_URL || "";
  }

  async registerUser(data: {
    fullName: string;
    email: string;
    password: string;
  }) {
    const res = await fetch(`${this.baseUrl}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.status === 201)
      return {
        success: true,
        message: "Verification email sent.",
        status: res.status,
      };
    if (res.status === 409)
      return {
        success: false,
        message: "Email already in use.",
        status: res.status,
      };
    if (res.status === 422)
      return {
        success: false,
        message: "Validation error.",
        details: await res.json(),
        status: res.status,
      };
    return { success: false, message: "Unknown error.", status: res.status };
  }

  async login(data: { email: string; password: string }) {
    const res = await fetch(`${this.baseUrl}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
    if (res.status === 200)
      return {
        success: true,
        message: "Login successful.",
        status: res.status,
      };
    if (res.status === 401)
      return {
        success: false,
        message: "Invalid credentials.",
        status: res.status,
      };
    if (res.status === 403)
      return {
        success: false,
        message: "Email not verified. Verification link re-sent.",
        status: res.status,
      };
    if (res.status === 422)
      return {
        success: false,
        message: "Validation error.",
        details: await res.json(),
        status: res.status,
      };
    return { success: false, message: "Unknown error.", status: res.status };
  }

  async verifyEmail(token: string) {
    const res = await fetch(
      `${this.baseUrl}/auth/verify-email?token=${encodeURIComponent(token)}`
    );
    if (res.status === 302)
      return {
        success: true,
        message: "Redirecting to verified page.",
        status: res.status,
      };
    if (res.status === 400)
      return {
        success: false,
        message: "Invalid or expired token.",
        status: res.status,
      };
    return { success: false, message: "Unknown error.", status: res.status };
  }

  async forgotPassword(email: string) {
    const res = await fetch(`${this.baseUrl}/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (res.status === 200)
      return {
        success: true,
        message: "Password reset email sent.",
        status: res.status,
      };
    if (res.status === 422)
      return {
        success: false,
        message: "Validation error.",
        details: await res.json(),
        status: res.status,
      };
    return { success: false, message: "Unknown error.", status: res.status };
  }

  async resetPassword(data: { token: string; newPassword: string }) {
    const res = await fetch(`${this.baseUrl}/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.status === 200)
      return {
        success: true,
        message: "Password updated.",
        status: res.status,
      };
    if (res.status === 400)
      return {
        success: false,
        message: "Invalid or expired token.",
        status: res.status,
      };
    if (res.status === 422)
      return {
        success: false,
        message: "Validation error.",
        details: await res.json(),
        status: res.status,
      };
    return { success: false, message: "Unknown error.", status: res.status };
  }

  async signout() {
    const res = await fetch(`${this.baseUrl}/auth/signout`, {
      method: "POST",
      credentials: "include",
    });
    if (res.status === 200)
      return { success: true, message: "Signed out.", status: res.status };
    return { success: false, message: "Unknown error.", status: res.status };
  }

  async me() {
    const res = await fetch(`${this.baseUrl}/auth/me`, {
      credentials: "include",
    });
    if (res.status === 200)
      return { success: true, user: await res.json(), status: res.status };
    if (res.status === 401)
      return { success: false, message: "Unauthorized.", status: res.status };
    return { success: false, message: "Unknown error.", status: res.status };
  }
}
