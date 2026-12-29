import express from "express";
import cookieParser from "cookie-parser";


import authRouter from "./routes/Auth";
import feedGroupRouter from "./routes/FeedGroup";
import readFeedsRouter from "./routes/ReadFeeds";
import savedFeedsRouter from "./routes/SavedFeeds";
import visitRouter from "./routes/Visit";

const app = express();
const PORT = 3001;
app.use(express.json());
app.use(cookieParser());



app.get("/api/health", (_req, res) => {  res.json({ ok: true });});

app.use("/api", authRouter);                 
app.use("/api/feed-group", feedGroupRouter);
app.use("/api/read-feeds", readFeedsRouter);  
app.use("/api/saved-feeds", savedFeedsRouter);
app.use("/api/last-visit", visitRouter);



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
