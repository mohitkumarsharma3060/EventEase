// app/api/auth/[...nextauth]/route.ts
import { handlers } from "@/auth";

// Explicitly set Node.js runtime
export const runtime = "nodejs";

export const { GET, POST } = handlers;
