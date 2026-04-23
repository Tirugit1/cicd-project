const request = require("supertest");
const express = require("express");

const app = express();
app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy" });
});
app.get("/", (req, res) => res.status(200).send("OK"));

describe("API Endpoints", () => {
  test("GET / returns 200", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
  });

  test("GET /health returns healthy status", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("healthy");
  });
});
