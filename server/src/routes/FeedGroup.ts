
import { Router } from "express";
import { pool } from "../db";
import type { FeedGroupSQL } from "../types/type";
import { requireAuth } from "../middleware/Auth";


const feedGroupRouter = Router();
feedGroupRouter.use(requireAuth); 

/*============================== Set Feeds Group =================================================*/
async function SetFeedsGroup(userId: number, FeedGroup: FeedGroupSQL) {
  try {
    await pool.query(
      "insert into feed_groups (user_id , url , sourcename , pinned) values ($1 , $2 , $3 , $4 );",
      [userId, FeedGroup.url, FeedGroup.sourcename, FeedGroup.pinned],
    );
    return "ok";
  } catch (error) {
    console.log(error);
    return "error";
  }
}
feedGroupRouter.post("/", requireAuth, async (req, res) => {
  const current = await SetFeedsGroup(req.userId!, req.body);
  if (current === "ok") return res.status(200).json({ ok: true });
  return res.status(500).json({ error: "Server error" });
});
/*============================== Get Feeds Group =================================================*/
async function GetFeedsGroup(userId: number) {
  try {
    const result = await pool.query(
      "select * from feed_groups where user_id =$1 order by pinned desc, id",
      [userId],
    );
    return { status: "ok" as const ,data:result.rows};
  } catch (error) {
    console.log(error);
    return { status: "error" as const };
  }
}

feedGroupRouter.get("/", requireAuth, async (req, res) => {
  const current = await GetFeedsGroup(req.userId!);
  if(current.status==="ok")
    return res.status(200).json(current.data)  
  if(current.status==="error")
    return res.status(500).json({error:"Server error"})
});
/*============================== Delete Feeds Group =================================================*/
async function DeleteFeedsGroup(userId: number, url: string) {
  try {
    await pool.query("Delete from feed_groups  where user_id=$1 and url=$2;", [
      userId,
      url,
    ]);
    return "ok";
  } catch (error) {
    console.log(error);
    return "error";
  }
}

feedGroupRouter.delete("/", requireAuth, async (req, res) => {
  const { url } = req.body;
  const current = await DeleteFeedsGroup(req.userId!, url);
  if (current === "ok") return res.status(200).json({ ok: true });
  return res.status(500).json({ error: "Server error" });
});
/*============================== Pin Feeds Group =================================================*/
async function PinFeedsGroup(value: boolean, userId: number, url: string) {
  try {
    await pool.query(
      "update  feed_groups set pinned=$1 where user_id =$2 and url =$3",
      [value, userId, url],
    );
    return "ok";
  } catch (error) {
    console.log(error);
    return "error";
  }
}

feedGroupRouter.put("/pin", requireAuth, async (req, res) => {
  const { url, value } = req.body;
  const current = await PinFeedsGroup(value, req.userId!, url);
  if (current === "ok") return res.status(200).json({ ok: true });
  return res.status(500).json({ error: "Server error" });
});
/*============================== Rename Feeds Group =================================================*/
async function RenameFeedsGroup(name: string, userId: number, url: string) {
  try {
    await pool.query(
      "update  feed_groups set sourcename=$1 where user_id =$2 and url =$3",
      [name, userId, url],
    );
    return "ok";
  } catch (error) {
    console.log(error);
    return "error";
  }
}
feedGroupRouter.put("/Rename", requireAuth, async (req, res) => {
  const { url, name } = req.body;

  const clean = typeof name === "string" ? name.trim() : "";

  if (!url || !clean)
    return res.status(400).json({ error: "This field is empty." });
  if (clean.length < 3)
    return res
      .status(422)
      .json({ error: "Name must be at least 3 characters." });

  try {
    const dup = await pool.query(
      "select 1 from feed_groups where user_id = $1 and lower(sourcename) = lower($2) and url <> $3",
      [req.userId, clean, url],
    );
    if (dup.rowCount)
      return res
        .status(409)
        .json({ error: "This name already exists in your list." });

    const current = await RenameFeedsGroup(clean, req.userId!, url);
    if (current === "ok") return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});



export default feedGroupRouter;