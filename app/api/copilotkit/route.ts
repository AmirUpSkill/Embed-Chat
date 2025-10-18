import {
  CopilotRuntime,
  GoogleGenerativeAIAdapter,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import { NextRequest } from "next/server";

const runtime = new CopilotRuntime();

const serviceAdapter = new GoogleGenerativeAIAdapter({
  model: "gemini-flash-latest",
  apiKey: process.env.GEMINI_KEY,
});

export const POST = async (req: NextRequest) => {
  const { POST: handler } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    serviceAdapter,
    endpoint: "/api/copilotkit",
  });

  return handler(req);
};
