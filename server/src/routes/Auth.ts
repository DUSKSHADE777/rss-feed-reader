import { Router } from "express";
import { pool } from "../db";
import bcrypt from "bcrypt";

import { StartSession } from "../middleware/Cookie";

const authRouter = Router();


/*============================== Sign up ==========================================*/
export async function SignUp(email: string, password: string) {
  const hash = await bcrypt.hash(password, 10);
  try {
    const r = await pool.query(
      "insert into users (email, password_hash, last_visit_at) values ($1, $2 , now()) returning id",
      [email, hash],
    );
    return { status: "ok" as const, id: r.rows[0].id as number };
  } catch (err: any) {
    if (err.code === "23505") return { status: "exists" as const };
    console.error(err);
    return { status: "error" as const };
  }
}

authRouter.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  const clean = email.trim().toLowerCase();
  if (typeof clean !== "string" || typeof password !== "string")
    return res.status(400).json({ error: "missing fields" });
  if (!/^\S+@\S+\.\S+$/.test(clean))
    return res.status(422).json({ error: "invalid email" });
  if (password.length < 8)
    return res
      .status(422)
      .json({ error: "password must be at least 8 characters" });

  const rect = await SignUp(clean, password);
  if (rect.status === "ok") {
    StartSession(res, rect.id);
    return res.status(200).json({ ok: true });
  }

  if (rect.status === "exists") {
    return res.status(409).json({ error: "account already exists" });
  }
  return res.status(500).json({ error: "Server error" });
});
/*==================================== Log in =================================================*/

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (typeof email !== "string" || typeof password !== "string")
    return res.status(400).json({ error: "missing fields" });
  try {
    const result = await pool.query(
      "select id ,password_hash,last_visit_at  from users where email =$1",
      [email],
    );

    const user = result.rows[0];

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: "invalid email or password" });
    }

    StartSession(res, user.id);

    res.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
});
/*==================================== Log out =================================================*/
authRouter.post("/logout", (_req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
  });
  res.json({ ok: true });
});

export default authRouter;
