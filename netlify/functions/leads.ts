import type { Handler } from "@netlify/functions";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ message: "Method Not Allowed" }) };
  }

  let body: Record<string, string> = {};
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, body: JSON.stringify({ message: "JSON inválido" }) };
  }

  const { email, name } = body;
  if (!email) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Email é obrigatório", field: "email" }),
    };
  }

  try {
    const result = await pool.query(
      `INSERT INTO leads (email, name) VALUES ($1, $2)
       ON CONFLICT DO NOTHING
       RETURNING id, email, name, created_at`,
      [email.trim().toLowerCase(), name?.trim() || null]
    );
    return {
      statusCode: 201,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result.rows[0] ?? { email }),
    };
  } catch (err) {
    console.error("leads insert error:", err);
    return { statusCode: 500, body: JSON.stringify({ message: "Erro interno" }) };
  }
};
