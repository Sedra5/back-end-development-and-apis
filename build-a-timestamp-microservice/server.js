import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line

app.get(["/api", "/api/:date"], (req, res) => {
  const { date: dateParam } = req.params;

  let parsedDate;

  if (!dateParam) {
    parsedDate = new Date();
  } else if (/^-?\d+$/.test(dateParam)) {
    parsedDate = new Date(Number(dateParam));
  } else {
    parsedDate = new Date(dateParam);
  }

  if (Number.isNaN(parsedDate.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  return res.json({
    unix: parsedDate.getTime(),
    utc: parsedDate.toUTCString(),
  });
});

// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});