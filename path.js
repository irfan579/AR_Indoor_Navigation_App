const express = require('express');
const router = express.Router();

// Sample graph (replace with your actual indoor map data)
const graph = {
  A1: { A2: 1, B1: 2 },
  A2: { A1: 1, B2: 2 },
  B1: { A1: 2, B2: 1 },
  B2: { A2: 2, B1: 1, C2: 1 },
  C2: { B2: 1, C3: 2 },
  C3: { C2: 2 }
};

// Simple BFS pathfinder
function findPathBFS(graph, start, end) {
  let queue = [[start]];
  let visited = new Set();

  while (queue.length) {
    let path = queue.shift();
    let node = path[path.length - 1];
    if (node === end) return path;
    if (!visited.has(node)) {
      visited.add(node);
      for (let neighbor in graph[node]) {
        let newPath = [...path, neighbor];
        queue.push(newPath);
      }
    }
  }
  return []; // no path
}

// /path?start=A1&end=C3
router.get('/', (req, res) => {
  const { start, end } = req.query;
  if (!start || !end) return res.status(400).json({ error: "Start and end required" });

  const path = findPathBFS(graph, start, end);
  res.json({ start, end, path });
});

module.exports = router;
