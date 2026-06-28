import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const { email, name } = req.body || {};
  if (!email || typeof email !== "string") {
    return res.status(400).json({ message: "Email é obrigatório", field: "email" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO leads (email, name) VALUES ($1, $2)
       ON CONFLICT DO NOTHING
       RETURNING id, email, name, created_at`,
      [email.trim().toLowerCase(), name?.trim() || null]
    );
    return res.status(201).json(result.rows[0] ?? { email });
  } catch (err) {
    console.error("leads insert error:", err);
    return res.status(500).json({ message: "Erro interno" });
  }
}
