import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The MCP server reads any logo's SVG or component source at request time
  // (everything else is prerendered): ship those files with its function.
  outputFileTracingIncludes: {
    "/mcp": ["./logos-data/logos/**/*.svg", "./logos-data/components/**/*.tsx"],
  },
};

export default nextConfig;
