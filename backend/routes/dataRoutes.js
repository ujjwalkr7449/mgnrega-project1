import express from "express";
import axios from "axios";
import DistrictData from "../models/districtModel.js";

const router = express.Router();

// Fetch from API or DB
router.get("/district/:name", async (req, res) => {
  const districtName = req.params.name;

  try {
    // 1️⃣ Try local DB first
    const localData = await DistrictData.find({ district_name: districtName });
    if (localData.length > 0) return res.json(localData);

    // 2️⃣ Fetch from data.gov.in API (example URL - you will replace with correct endpoint)
    const apiUrl = `https://api.data.gov.in/resource/xxxxx?api-key=YOUR_API_KEY&format=json&filters[district_name]=${districtName}`;
    const response = await axios.get(apiUrl);
    const apiData = response.data.records;

    // 3️⃣ Save in DB for future use
    await DistrictData.insertMany(apiData);
    res.json(apiData);
  } catch (err) {
    res.status(500).json({ message: "Error fetching data" });
  }
});

export default router;
