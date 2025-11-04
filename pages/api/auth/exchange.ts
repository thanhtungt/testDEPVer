import type { NextApiRequest, NextApiResponse } from "next"

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const { idToken } = req.body;

  // Gọi qua .NET backend
  const response = await fetch(`${process.env.MBI_API_URL}/api/AuthAPI/google-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken })
  });

  if (!response.ok) {
    const error = await response.text();
    return res.status(401).json({ error });
  }

  const data = await response.json();
  return res.status(200).json(data);
}
