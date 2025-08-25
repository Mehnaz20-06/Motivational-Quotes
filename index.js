const express = require("express");
const app = express();
const PORT = 3000;

// EJS setup
app.set("view engine", "ejs");
app.use(express.static("public")); // serve CSS/JS files

// Quotes
const motivationalQuotes = [
  "Push yourself, because no one else is going to do it for you.",
  "Success is not for the lazy.",
  "Hard work beats talent when talent doesn’t work hard.",
  "Stay positive, work hard, make it happen.",
  "Don’t watch the clock; do what it does. Keep going."
];

const relaxingQuotes = [
  "Relax. Recharge. Reflect. Weekends are for self-care.",
  "Take time to do what makes your soul happy.",
  "Sometimes the most productive thing you can do is relax.",
  "It’s a good weekend to have a good weekend.",
  "Rest, because you deserve it."
];

// API endpoint → send a quote based on day
app.get("/quote/:day", (req, res) => {
  const day = req.params.day.toLowerCase();

  const weekdays = ["monday","tuesday","wednesday","thursday","friday"];
  const weekends = ["saturday","sunday"];

  let quote = "";

  if (weekdays.includes(day)) {
    quote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
  } else {
    quote = relaxingQuotes[Math.floor(Math.random() * relaxingQuotes.length)];
  }

  res.json({ quote });
});

// Render homepage
app.get("/", (req, res) => {
  res.render("index");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
