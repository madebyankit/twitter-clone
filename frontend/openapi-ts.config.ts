import { defineConfig } from "@hey-api/openapi-ts";

// Generates src/api-client from openapi.json (exported by the backend). Never edit the output by hand.
export default defineConfig({
  input: "./openapi.json",
  output: "src/api-client",
  plugins: ["@hey-api/client-fetch", "@tanstack/react-query"],
});
