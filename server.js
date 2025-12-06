
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

function emi(p, r, y) {
  const n = y * 12;
  const i = (r / 12) / 100;
  return (p * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
}

function fd(p, r, y) {
  return p * Math.pow((1 + r / 100 / 4), 4 * y);
}

function rd(m, r, y) {
  const i = r / 100 / 12;
  const n = y * 12;
  return m * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
}

app.post("/api/emi", (req, res) => {
  const { principal, rate, years } = req.body;
  res.json({ emi: emi(principal, rate, years).toFixed(2), currency: "INR" });
});

app.post("/api/fd", (req, res) => {
  const { principal, rate, years } = req.body;
  res.json({ amount: fd(principal, rate, years).toFixed(2), currency: "INR" });
});

app.post("/api/rd", (req, res) => {
  const { monthly, rate, years } = req.body;
  res.json({ amount: rd(monthly, rate, years).toFixed(2), currency: "INR" });
});

app.listen(PORT, () => console.log("Backend running on port 4000"));
