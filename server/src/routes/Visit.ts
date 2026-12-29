import { Router } from "express";
import { pool } from "../db";
import { requireAuth } from "../middleware/Auth";
const visitRouter = Router();
visitRouter.use(requireAuth); 


/*========================================== get last visit ===========================================================*/
visitRouter.post("/", requireAuth, async (req, res) => {
  try {
    const old = await pool.query(
      `select last_visit_at as "previousVisit" from users where id = $1`,
      [req.userId],
    );
    await pool.query("update users set last_visit_at = now() where id = $1", [
      req.userId,
    ]);

    res.status(200).json({ previousVisit: old.rows[0]?.previousVisit ?? null });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});


export default visitRouter;