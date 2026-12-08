import type { Request, Response } from "express";
import { createApp } from "./server.js";

let appPromise: ReturnType<typeof createApp> | null = null;

export async function handleVercelRequest(
  req: Request,
  res: Response,
  route: string,
): Promise<void> {
  appPromise ||= createApp();
  const app = await appPromise;
  const query = new URL(req.url, "http://localhost").search;
  req.url = `${route}${query}`;
  app(req, res);
}
