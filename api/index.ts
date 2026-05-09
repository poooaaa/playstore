import express from "express";
import gplay from "google-play-scraper";

const app = express();

// API Endpoints
app.get("/api/top-content", async (req, res) => {
  try {
    console.log("Fetching Play Store data for Vercel...");
    
    const apps = await gplay.list({
      collection: (gplay.collection as any).TOP_FREE,
      num: 150,
      fullDetail: false
    });

    const games = await gplay.list({
      category: (gplay.category as any).GAME,
      collection: (gplay.collection as any).TOP_FREE,
      num: 150,
      fullDetail: false
    });

    res.json({
      apps: apps.map(item => ({
        title: item.title,
        rating: item.scoreText || item.score?.toFixed(1) || "N/A",
        image: item.icon,
        url: item.url,
        developer: item.developer
      })),
      games: games.map(item => ({
        title: item.title,
        rating: item.scoreText || item.score?.toFixed(1) || "N/A",
        image: item.icon,
        url: item.url,
        developer: item.developer
      }))
    });
  } catch (error) {
    console.error("Error fetching Play Store data:", error);
    res.status(500).json({ error: "Failed to fetch data from Play Store" });
  }
});

// Export app for Vercel
export default app;
