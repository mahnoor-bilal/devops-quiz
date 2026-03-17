const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

const REG_NO = "SP23-BCS-038";

app.get("/solve", async (req, res) => {
  try {
    const response = await axios.get(
      `http://13.239.16.24:8000/challenge?reg=${REG_NO}`
    );

    const data = response.data;

    const numbers = data.numbers;
    const multiplier = data.multiplier;

    const sum = numbers.reduce((a, b) => a + b, 0);

    const lastTwoDigits = parseInt(REG_NO.slice(-2));

    const result = sum * multiplier + lastTwoDigits;

    res.json({
      registration_number: REG_NO,
      result: result,
    });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});