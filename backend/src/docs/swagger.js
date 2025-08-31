import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";
import { env } from "../config/env.js";

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Prodexa API",
      version: "1.0.0",
    },
    servers: [{ url: `${env.APP_URL}/api` }],
    components: {
      securitySchemes: {
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: env.COOKIE_ACCESS || "accessToken",
        },
      },
      schemas: {
        RegisterInput: {
          type: "object",
          required: ["fullName", "email", "password"],
          properties: {
            fullName: { type: "string", example: "Ahsan Ali" },
            email: {
              type: "string",
              format: "email",
              example: "ahsan@example.com",
            },
            password: { type: "string", example: "Secret123" },
          },
        },
        LoginInput: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "ahsan@example.com",
            },
            password: { type: "string", example: "Secret123" },
          },
        },
        ForgotInput: {
          type: "object",
          required: ["email"],
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "ahsan@example.com",
            },
          },
        },
        ResetInput: {
          type: "object",
          required: ["token", "newPassword"],
          properties: {
            token: { type: "string" },
            newPassword: { type: "string", example: "NewSecret123" },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
};

export const swaggerSpec = swaggerJSDoc(options);
export const swaggerServe = swaggerUi.serve;
export const swaggerSetup = swaggerUi.setup(swaggerSpec, { explorer: true });
