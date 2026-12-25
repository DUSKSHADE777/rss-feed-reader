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
app.post("/api/feed-group", requireAuth, async (req: any, res) => {
  const current = await SetFeedsGroup(req.userId, req.body);
  if (current === "ok") return res.status(200).json({ ok: true });
  return res.status(500).json({ error: "server error" });
});
/*============================== Get Feeds Group =================================================*/
async function GetFeedsGroup(userId: number) {
  try {
    const result = await pool.query(
      "select * from feed_groups where user_id =$1 order by pinned desc, id",
      [userId],
    );
    return result.rows;
  } catch (error) {
    console.log(error);
    return [];
  }
}

app.get("/api/feed-group", requireAuth, async (req: any, res) => {
  const current = await GetFeedsGroup(req.userId);
  res.json(current);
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

app.delete("/api/feed-group", requireAuth, async (req: any, res) => {
  const { url } = req.body;
  const current = await DeleteFeedsGroup(req.userId, url);
  if (current === "ok") return res.status(200).json({ ok: true });
  return res.status(500).json({ error: "server error" });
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

app.put("/api/feed-group/pin", requireAuth, async (req: any, res) => {
  const { url, value } = req.body;
  const current = await PinFeedsGroup(value, req.userId, url);
  if (current === "ok") return res.status(200).json({ ok: true });
  return res.status(500).json({ error: "server error" });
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
app.put("/api/feed-group/Rename", requireAuth, async (req: any, res) => {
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

    const current = await RenameFeedsGroup(clean, req.userId, url);
    if (current === "ok") return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
});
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
/*==================================== Log out =================================================*/
app.post("/api/logout", (_req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
  });
  res.json({ ok: true });
});
/*========================================== get last visit ===========================================================*/
app.post("/api/last-visit", requireAuth, async (req: any, res) => {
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
    res.status(500).json({ error: "server error" });
  }
});
/*==================================== Get read Feeds =================================================*/

async function GetReadFeeds(userId: number) {
  try {
    const result = await pool.query(
      "select link from read_feeds rf  where rf.user_id =$1;",
      [userId],
    );
    return result.rows;
  } catch (error) {
    console.error(error);
    return [];
  }
}

app.get("/api/read-Feeds", requireAuth, async (req: any, res) => {
  const current = await GetReadFeeds(req.userId);
  res.json(current);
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
app.post("/api/read-Feeds", requireAuth, async (req: any, res) => {
  const { link } = req.body;
  const current = await SetReadFeeds(req.userId, link);
  if (current === "ok") return res.status(200).json({ ok: true });
  return res.status(500).json({ error: "server error" });
});

/*==================================== listen to port =================================================*/
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
