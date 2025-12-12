import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import pkg from "pg";
import "dotenv/config";
import detect from "detect-port";  // 👈 auto-fix busy ports
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ==========================
// Database Connection (Supabase PostgreSQL) or Mock/Custom Map Fallback
// ==========================
let pool = null;
const hasDatabaseUrl = !!process.env.DATABASE_URL;

if (hasDatabaseUrl) {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  pool.connect()
    .then(() => console.log("✅ Connected to Supabase PostgreSQL"))
    .catch(err => console.error("❌ Database connection error:", err.message));
} else {
  console.log("ℹ️ DATABASE_URL not set. Using in-memory demo data.");
}

// Resolve dirname for ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const mapFilePath = path.join(__dirname, "map.json");

// Load custom map file if present
let customMap = null;
try {
  if (fs.existsSync(mapFilePath)) {
    const raw = fs.readFileSync(mapFilePath, "utf-8");
    customMap = JSON.parse(raw);
    console.log("🗺️ Loaded custom map from map.json");
  }
} catch (e) {
  console.warn("⚠️ Failed to load map.json:", e.message);
}

// Demo indoor map data (used when DATABASE_URL and custom map are not set)
const demoWaypoints = [
  { id: 1, name: "Entrance", x: 0, y: 0 },
  { id: 2, name: "Lobby", x: 5, y: 0 },
  { id: 3, name: "Elevator", x: 10, y: 0 },
  { id: 4, name: "Hall A", x: 10, y: 5 },
  { id: 5, name: "Room 101", x: 15, y: 5 },
  { id: 6, name: "Cafeteria", x: 10, y: -5 }
];

const demoEdges = [
  { id: 1, from_id: 1, to_id: 2, distance: 5 },
  { id: 2, from_id: 2, to_id: 3, distance: 5 },
  { id: 3, from_id: 3, to_id: 4, distance: 5 },
  { id: 4, from_id: 4, to_id: 5, distance: 5 },
  { id: 5, from_id: 3, to_id: 6, distance: 5 },
  { id: 6, from_id: 2, to_id: 6, distance: Math.sqrt(25 + 25) }
];

async function getWaypoints() {
  try {
    if (pool) {
      const result = await pool.query("SELECT * FROM waypoints");
      return result.rows;
    }
  } catch (error) {
    console.log("⚠️ Database query failed, using fallback data:", error.message);
  }
  
  if (customMap && Array.isArray(customMap.waypoints)) return customMap.waypoints;
  return demoWaypoints;
}

async function getEdges() {
  try {
    if (pool) {
      const result = await pool.query("SELECT * FROM edges");
      return result.rows;
    }
  } catch (error) {
    console.log("⚠️ Database query failed, using fallback data:", error.message);
  }
  
  if (customMap && Array.isArray(customMap.edges)) return customMap.edges;
  return demoEdges;
}

// ==========================
// 1. Test Route
// ==========================
app.get("/", (req, res) => {
  res.json({ 
    status: "Backend running successfully 🚀",
    database: pool ? "Connected" : "Using fallback data",
    timestamp: new Date().toISOString()
  });
});

app.get("/status", (req, res) => {
  res.json({ 
    status: "ok",
    database: pool ? "connected" : "fallback",
    waypoints: demoWaypoints.length,
    edges: demoEdges.length
  });
});

// ==========================
// 2. Get All Waypoints
// ==========================
app.get("/waypoints", async (req, res) => {
  try {
    const waypoints = await getWaypoints();
    res.json(waypoints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================
// 3. Get All Edges
// ==========================
app.get("/edges", async (req, res) => {
  try {
    const edges = await getEdges();
    res.json(edges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Combined graph endpoint
app.get("/graph", async (req, res) => {
  try {
    const [waypoints, edges] = await Promise.all([getWaypoints(), getEdges()]);
    res.json({ waypoints, edges });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get/Set entire map (file-backed when DB is not configured)
app.get("/map", async (req, res) => {
  try {
    const [waypoints, edges] = await Promise.all([getWaypoints(), getEdges()]);
    res.json({ waypoints, edges });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/map", async (req, res) => {
  try {
    const { waypoints, edges } = req.body || {};
    if (!Array.isArray(waypoints) || !Array.isArray(edges)) {
      return res.status(400).json({ error: "Invalid payload. Expect { waypoints: [], edges: [] }" });
    }

    if (pool) {
      // Save into DB in a transaction: replace existing content
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        await client.query("DELETE FROM edges");
        await client.query("DELETE FROM waypoints");

        for (const w of waypoints) {
          await client.query(
            "INSERT INTO waypoints (id, name, x, y) VALUES ($1, $2, $3, $4)",
            [w.id, w.name, w.x, w.y]
          );
        }
        for (const e of edges) {
          await client.query(
            "INSERT INTO edges (id, from_id, to_id, distance) VALUES ($1, $2, $3, $4)",
            [e.id, e.from_id, e.to_id, e.distance]
          );
        }
        await client.query("COMMIT");
        res.json({ ok: true, stored: "database" });
      } catch (dbErr) {
        await client.query("ROLLBACK");
        throw dbErr;
      } finally {
        client.release();
      }
      return;
    }

    const payload = { waypoints, edges };
    fs.writeFileSync(mapFilePath, JSON.stringify(payload, null, 2), "utf-8");
    customMap = payload;
    res.json({ ok: true, stored: "file" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================
// 4. Find Shortest Path (A*)
// ==========================
app.get("/path", async (req, res) => {
  const fromId = parseInt(req.query.from);
  const toId = parseInt(req.query.to);

  if (!fromId || !toId) {
    return res.status(400).json({ error: "Please provide from and to IDs" });
  }

  try {
    const waypoints = await getWaypoints();
    const edges = await getEdges();

    // Build graph
    const graph = {};
    waypoints.forEach(wp => {
      graph[wp.id] = [];
    });
    edges.forEach(edge => {
      graph[edge.from_id].push({ node: edge.to_id, cost: edge.distance });
      graph[edge.to_id].push({ node: edge.from_id, cost: edge.distance }); // undirected
    });

    // A* Heuristic (Euclidean distance)
    function heuristic(a, b) {
      const wpA = waypoints.find(w => w.id === a);
      const wpB = waypoints.find(w => w.id === b);
      return Math.sqrt((wpA.x - wpB.x) ** 2 + (wpA.y - wpB.y) ** 2);
    }

    // A* Algorithm
    function aStar(start, goal) {
      let openSet = [start];
      let cameFrom = {};
      let gScore = { [start]: 0 };
      let fScore = { [start]: heuristic(start, goal) };

      while (openSet.length > 0) {
        let current = openSet.reduce((a, b) => fScore[a] < fScore[b] ? a : b);

        if (current === goal) {
          let path = [current];
          while (cameFrom[current]) {
            current = cameFrom[current];
            path.unshift(current);
          }
          return path;
        }

        openSet = openSet.filter(n => n !== current);
        for (let neighbor of graph[current]) {
          let tentativeG = gScore[current] + neighbor.cost;
          if (tentativeG < (gScore[neighbor.node] || Infinity)) {
            cameFrom[neighbor.node] = current;
            gScore[neighbor.node] = tentativeG;
            fScore[neighbor.node] = tentativeG + heuristic(neighbor.node, goal);
            if (!openSet.includes(neighbor.node)) openSet.push(neighbor.node);
          }
        }
      }
      return null;
    }

    const path = aStar(fromId, toId);

    // Build enriched steps with coordinates and names
    const steps = (path || []).map((id) => {
      const wp = waypoints.find(w => w.id === id);
      return { id: wp.id, name: wp.name, x: wp.x, y: wp.y };
    });

    res.json({ path: steps });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================
// Start Server with Auto-Port Detection
// ==========================
const DEFAULT_PORT = process.env.PORT || 4001;

async function startServer() {
  const freePort = await detect(DEFAULT_PORT);

  if (freePort !== DEFAULT_PORT) {
    console.log(`⚠️ Port ${DEFAULT_PORT} is busy. Switching to ${freePort}`);
  }

  app.listen(freePort, () => {
    console.log(`🚀 Server running on http://localhost:${freePort}`);
  });
}

startServer();
