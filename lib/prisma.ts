import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  const adapter = connectionString ? new PrismaNeon({ connectionString }) : undefined;

  return new PrismaClient({
    ...(adapter ? { adapter } : {}),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

const basePrisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = basePrisma;

export const prisma = basePrisma.$extends({
  query: {
    $allOperations({ model, operation, args, query }) {
      return withDbRetry(() => query(args));
    },
  },
});

/**
 * Executes a database operation with automatic retry on Neon Serverless cold-starts
 * or closed idle connections.
 */
export async function withDbRetry<T>(operation: () => Promise<T>, maxRetries = 3): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (err: unknown) {
      lastError = err;
      const errMsg = err instanceof Error ? err.message : String(err);
      const isConnectionIssue =
        errMsg.includes("Can't reach database server") ||
        errMsg.includes("Connection terminated") ||
        errMsg.includes("connection closed") ||
        errMsg.includes("Closed") ||
        errMsg.includes("kind: Closed") ||
        errMsg.includes("ECONNRESET") ||
        errMsg.includes("ETIMEDOUT") ||
        errMsg.includes("P1001") ||
        errMsg.includes("P1017") ||
        errMsg.includes("timeout");

      if (isConnectionIssue && attempt < maxRetries) {
        console.warn(`[NeonDB] Retrying database query (attempt ${attempt + 1}/${maxRetries}) after connection reset...`);
        await basePrisma.$disconnect().catch(() => {});
        await new Promise((resolve) => setTimeout(resolve, 1200 * attempt));
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

export default prisma;
