import express from "express";
import { pool } from "./db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import { FeedGroupSQL, FeedSQL } from "./types/type";

const app = express();
const PORT = 3001;
app.use(express.json());
app.use(cookieParser());
app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});
/*================================= get user id  =================================================*/
function requireAuth(req: any, res: any, next: any) {
  try {
    const payload: any = jwt.verify(req.cookies.token, process.env.JWT_SECRET!);
    req.userId = payload.userId;
    next();
  } catch {
    res.status(401).json({ error: "not logged in" });
  }
}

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
      [id],
    );
    return result.rows;
  } catch (err) {
    console.error(err);
    return [];
  }
}

app.get("/api/saved-feeds", requireAuth, async (req: any, res) => {
  const rect = await GetSavedFeeds(req.userId);
  res.json(rect);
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

app.delete("/api/saved-feeds", requireAuth, async (req: any, res) => {
  const { link } = req.body;
  const current = await DeleteSaveFeed(req.userId, link);
  if (current === "ok") return res.status(201).json({ ok: true });
  return res.status(500).json({ error: "server error" });
});

/*============================== Set saved Feeds =================================================*/

export async function SetnewFeeds(feed: FeedSQL, userId: number) {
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

app.post("/api/saved-feeds", requireAuth, async (req: any, res) => {
  const current = await SetnewFeeds(req.body, req.userId);
  if (current === "ok") return res.status(201).json({ ok: true });
  return res.status(500).json({ error: "server error" });
});
/*============================== Set Feeds Group =================================================*/
async function SetFeedsGroup( userId: number, FeedGroup:FeedGroupSQL) {
  try {
     await pool.query(
      "insert into feed_groups (user_id , url , sourcename , pinned) values ($1 , $2 , $3 , $4 );",
      [userId, FeedGroup.url, FeedGroup.sourcename, FeedGroup.pinned]
    );
    return "ok"
  } catch (error)
  {
    console.log(error)
    return "error"
  }
}
app.post("/api/feed-group",requireAuth, async(req:any,res)=>{
const current =await SetFeedsGroup(req.userId,req.body)
  if (current === "ok") return res.status(201).json({ ok: true });
  return res.status(500).json({ error: "server error" });
})
/*============================== Get Feeds Group =================================================*/
async function GetFeedsGroup(userId:number){
  try {
    const result=await pool.query("select * from feed_groups where user_id =$1 order by pinned desc, id",[userId])
    return result.rows
  } catch (error) {
    console.log(error)
    return []
  }
}

app.get("/api/feed-group", requireAuth, async (req: any, res) => {
  const current = await GetFeedsGroup(req.userId);
  res.json(current);
});
/*============================== Delete Feeds Group =================================================*/
async function DeleteFeedsGroup(userId:number,url:string)
{
  try {
  await pool.query("Delete from feed_groups  where user_id=$1 and url=$2;",[userId,url])
  return "ok"
} catch (error) {
  console.log(error)
  return "error"
}
}

app.delete("/api/feed-group",requireAuth, async(req:any,res)=>{
  const {url}=req.body
  const current =await DeleteFeedsGroup(req.userId,url)
  if (current === "ok") return res.status(201).json({ ok: true });
  return res.status(500).json({ error: "server error" });
})
/*============================== Pin Feeds Group =================================================*/
async function PinFeedsGroup(value:boolean,userId:number,url:string)
{
  try {
  await pool.query("update  feed_groups set pinned=$1 where user_id =$2 and url =$3",[value,userId,url])
  return "ok"
} catch (error) {
  console.log(error)
  return "error"
}
}

app.put("/api/feed-group/pin",requireAuth, async(req:any,res)=>{
  const {url,value}=req.body
  const current =await PinFeedsGroup(value,req.userId,url)
  if (current === "ok") return res.status(201).json({ ok: true });
  return res.status(500).json({ error: "server error" });
})
/*============================== Rename Feeds Group =================================================*/
async function RenameFeedsGroup(name:string,userId:number,url:string)
{
  try {
  await pool.query("update  feed_groups set sourcename=$1 where user_id =$2 and url =$3",[name,userId,url])
  return "ok"
} catch (error) {
  console.log(error)
  return "error"
}
}
app.put("/api/feed-group/Rename",requireAuth, async(req:any,res)=>{
  const {url,name}=req.body
  const current =await RenameFeedsGroup(name,req.userId,url)
  if (current === "ok") return res.status(201).json({ ok: true });
  return res.status(500).json({ error: "server error" });
})
/*============================== Sign up ==========================================*/
export async function SignUp(email: string, password: string) {
  const hash = await bcrypt.hash(password, 10);
  try {
    await pool.query(
      "insert into users (email, password_hash, last_visit_at) values ($1, $2 , now())",
      [email, hash],
    );
    return "ok";
  } catch (err: any) {
    if (err.code === "23505") return "exists";
    console.error(err);
    return "error";
  }
}

app.post("/api/signup", async (req, res) => {
  const { email, password } = req.body;
  const rect = await SignUp(email, password);

  if (rect === "ok") return res.status(201).json({ ok: true });
  if (rect === "exists")
    return res.status(409).json({ error: "account already exists" });
  return res.status(500).json({ error: "server error" });
});
/*==================================== Log in =================================================*/

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  const result = await pool.query(
    "select id ,password_hash,last_visit_at  from users where email =$1",
    [email],
  );

  const user = result.rows[0];

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: "invalid email or password" });
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
    expiresIn: "7d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(201).json({ ok: true });
});

/*==================================== listen to port =================================================*/

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
