// import axios from "axios"; // For making API requests
// import { signIn, signOut } from "next-auth/react"; // For OAuth login (Google/GitHub)
// import { useRouter } from "next/router";

// // Define the base URL for your API
// const API_BASE_URL =
//   process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api";

// class AuthService {
//   // Custom Email/Password Login
//   async loginWithEmail(email: string, password: string) {
//     try {
//       // const response = await axios.post(`/api/auth/o/login`, {
//       //   email,
//       //   password,
//       // });
//       // console.log("Login response: ", response.data);
//       // if (response.data?.error) {
//       //   throw new Error(response.data.error);
//       // }

//       // Handle NextAuth.js signIn
//       const res = await signIn("credentials", {
//         email,
//         password,
//         redirect: false,
//       });
      
//       if (res?.error) {
//         throw new Error(res.error);
//       }

//       return res;
//     } catch (error) {
//       console.error("Error in email login: ", error);
//       throw new Error("Email login failed. Please try again.");
//     }
//   }

//   // Google OAuth Login
//   async loginWithGoogle() {
//     try {
//       const res = await signIn("google", { redirect: false });
//       if (res?.error) {
//         throw new Error(res.error);
//       }
//       return res;
//     } catch (error) {
//       console.error("Google login failed: ", error);
//       throw new Error("Google login failed. Please try again.");
//     }
//   }

//   // GitHub OAuth Login
//   async loginWithGitHub() {
//     try {
//       const res = await signIn("github", { redirect: false });
//       if (res?.error) {
//         throw new Error(res.error);
//       }
//       return res;
//     } catch (error) {
//       console.error("GitHub login failed: ", error);
//       throw new Error("GitHub login failed. Please try again.");
//     }
//   }

//   // User Registration (Email + Password)
//   async registerUser(fullName: string, email: string, password: string) {
//     try {
//       const response = await axios.post(`/api/register`, {
//         fullName,
//         email,
//         password,
//       });

//       if (response.status !== 200) {
//         throw new Error(response.data.message);
//       }

//       return response.data;
//     } catch (error) {
//       console.error("Registration failed: ", error);
//       throw new Error("Registration failed. Please try again.");
//     }
//   }

//   // Email Verification
//   async verifyEmail(email: string, code: string) {
//     try {
//       const response = await axios.post(`${API_BASE_URL}/auth/verify-email`, {
//         email,
//         code,
//       });

//       if (response.status !== 200) {
//         throw new Error(response.data.message);
//       }

//       return response.data;
//     } catch (error) {
//       console.error("Email verification failed: ", error);
//       throw new Error("Email verification failed. Please try again.");
//     }
//   }

//   // Forgot Password
//   async forgotPassword(email: string) {
//     try {
//       const response = await axios.post(
//         `${API_BASE_URL}/auth/forgot-password`,
//         {
//           email,
//         }
//       );

//       if (response.status !== 200) {
//         throw new Error(response.data.message);
//       }

//       return response.data;
//     } catch (error) {
//       console.error("Password reset failed: ", error);
//       throw new Error("Password reset failed. Please try again.");
//     }
//   }

//   // Password Reset
//   async resetPassword(token: string, newPassword: string) {
//     try {
//       const response = await axios.post(`${API_BASE_URL}/auth/reset-password`, {
//         token,
//         newPassword,
//       });

//       if (response.status !== 200) {
//         throw new Error(response.data.message);
//       }

//       return response.data;
//     } catch (error) {
//       console.error("Password reset failed: ", error);
//       throw new Error("Password reset failed. Please try again.");
//     }
//   }

//   // Logout
//   async logout() {
//     try {
//       await signOut({ redirect: false });
//       return { message: "Logged out successfully." };
//     } catch (error) {
//       console.error("Logout failed: ", error);
//       throw new Error("Logout failed. Please try again.");
//     }
//   }
// }

// export default new AuthService();
