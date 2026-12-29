import { Router } from "express";
import { pool } from "../db";
import { requireAuth } from "../middleware/Auth";


const readFeedsRouter = Router();
readFeedsRouter.use(requireAuth); 


/*==================================== Get read Feeds =================================================*/

async function GetReadFeeds(userId: number) {
  try {
    const result = await pool.query(
      "select link from read_feeds rf  where rf.user_id =$1;",
      [userId],
    );
    return {status:"ok",data:result.rows};
  } catch (error) {
    console.error(error);
    return {status:"error"};
  }
}

readFeedsRouter.get("/", requireAuth, async (req, res) => {
  const current = await GetReadFeeds(req.userId!);
    if(current.status==="ok")
    return res.status(200).json(current.data)  
  if(current.status==="error")
    return res.status(500).json({error:"Server error"})
});
/*==================================== Set read Feeds =================================================*/
async function SetReadFeeds(userId: number, link: string) {
  try {
    await pool.query(
      "insert  into read_feeds (link, user_id ) values ($1, $2) on conflict (user_id, link) do nothing;",
      [link, userId],
    );
    return "ok";
  } catch (error) {
    console.log(error);
    return "error";
  }
}
readFeedsRouter.post("/", requireAuth, async (req, res) => {
  const { link } = req.body as { link?: string }; 
  const current = await SetReadFeeds(req.userId!,link!);
  if (current === "ok") return res.status(200).json({ ok: true });
  return res.status(500).json({ error: "Server error" });
});



export default readFeedsRouter;