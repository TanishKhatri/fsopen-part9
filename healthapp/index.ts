/* eslint-disable */
import express from "express";
import { calculateBmi } from "./bmiCalculator.ts";
import { calculateExercises } from "./exerciseCalculator.ts";

const app = express();
app.use(express.json());

app.get("/hello", (_req, res) => {
  res.send("Hello Full Stack!");
});

app.get("/bmi", (req, res) => {
  const { height, weight } = req.query;
  if (height === undefined || weight === undefined) {
    return res.status(400).json({
      error: "malformatted parameters",
    });
  }

  let h: number = Number(height);
  let w: number = Number(weight);

  if (isNaN(h) || isNaN(w)) {
    return res.status(400).json({
      error: "malformatted parameters",
    });
  }

  const bmi: string = calculateBmi(h, w);
  return res.json({
    weight: w,
    height: h,
    bmi,
  });
});

app.post("/exercises", (req, res) => {
  const { daily_exercises, target } = req.body;
  if (target === undefined || daily_exercises === undefined) {
    return res.status(400).json({
      error: "parameters missing",
    });
  }

  if (
    !Array.isArray(daily_exercises) ||
    daily_exercises.some((value: any) => isNaN(Number(value))) ||
    isNaN(Number(target))
  ) {
    return res.status(400).json({
      error: "malformatted parameters",
    });
  }

  return res.json(calculateExercises(daily_exercises, target));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
