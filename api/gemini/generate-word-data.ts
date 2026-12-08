import type { Request, Response } from "express";
import { handleVercelRequest } from "../../vercelHandler.js";

export default function handler(req: Request, res: Response): Promise<void> {
  return handleVercelRequest(req, res, "/api/gemini/generate-word-data");
}
