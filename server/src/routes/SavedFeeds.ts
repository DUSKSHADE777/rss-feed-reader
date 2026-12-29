import {Router } from "express";
import { pool } from "../db";
import type { FeedSQL } from "../types/type";
import { requireAuth } from "../middleware/Auth";


const savedFeedsRouter = Router();
savedFeedsRouter.use(requireAuth); 

/*============================ Get Saved Feeds ===================================*/
export async function GetSavedFeeds(id: number) {
  try {
    const result = await pool.query(
      `select id, title, link, author, guid, description,
          coalesce(published_at, saved_at) as "publishedAt",
          source_name as "sourceName",
          category_name as "categoryName",
          image_src as "imageSrc",
          image_alt as "imageAlt"
   from saved_feeds
   where user_id = $1
   order by saved_at desc`,
      [id]
    );
    return {status:"ok",data:result.rows};
  } catch (err) {
    console.error(err);
    return {status:"error"};
  }
}

savedFeedsRouter.get("/", requireAuth, async (req, res) => {
  const current = await GetSavedFeeds(req.userId!);
    if(current.status==="ok")
    return res.status(200).json(current.data)  
  if(current.status==="error")
    return res.status(500).json({error:"Server error"})
});
/*============================== Delete saved Feeds =================================================*/
export async function DeleteSaveFeed(userId: number, link: string) {
  try {
    await pool.query(
      "delete from saved_feeds where user_id =$1 and link =$2;",
      [userId, link],
    );
    return "ok";
  } catch (error) {
    console.log(error);
    return "error";
  }
}

savedFeedsRouter.delete("/", requireAuth, async (req, res) => {
  const { link } = req.body;
  const current = await DeleteSaveFeed(req.userId!, link);
  if (current === "ok") return res.status(200).json({ ok: true });
  return res.status(500).json({ error: "Server error" });
});

/*============================== Set saved Feeds =================================================*/

export async function SetNewFeeds(feed: FeedSQL, userId: number) {
  try {
    await pool.query(
      `insert into saved_feeds(user_id,title,link,published_at,author,guid,description,source_name,category_name,image_src,image_alt)
values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
on conflict (user_id, link) do nothing;`,
      [
        userId,
        feed.title,
        feed.link,
        feed.publishedAt ?? null,
        feed.author ?? null,
        feed.guid ?? null,
        feed.description ?? null,
        feed.sourceName,
        feed.categoryName ?? null,
        feed.imageSrc ?? null,
        feed.imageAlt ?? null,
      ],
    );
    return "ok";
  } catch (err) {
    console.error(err);
    return "error";
  }
}

savedFeedsRouter.post("/", requireAuth, async (req, res) => {
  const current = await SetNewFeeds(req.body, req.userId!);
  if (current === "ok") return res.status(200).json({ ok: true });
  return res.status(500).json({ error: "Server error" });
});


export default savedFeedsRouter;