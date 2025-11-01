import mongoose from "mongoose";

const districtSchema = new mongoose.Schema({
  state_name: String,
  district_name: String,
  month: String,
  households_worked: Number,
  persons_worked: Number,
  total_expenditure: Number,
});

export default mongoose.model("DistrictData", districtSchema);
