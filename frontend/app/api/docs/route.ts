import { swaggerSpec } from "@/lib/swagger";
import swaggerUi from "swagger-ui-express";

// Handle GET request to serve Swagger UI
export function GET(req: Request) {
  return new Response(
    swaggerUi.generateHTML(swaggerSpec), // Generate Swagger UI HTML from the spec
    {
      status: 200,
      headers: { "Content-Type": "text/html" },
    }
  );
}
