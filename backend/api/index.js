import { createApp } from "../src/app.js";
import { connectDb } from "../src/config/db.js";
import { env } from "../src/config/env.js";

const app = createApp();
let dbConnectionPromise;

export default async function handler(req, res) {
  if (!dbConnectionPromise) {
    dbConnectionPromise = connectDb(env.mongoUri);
  }

  await dbConnectionPromise;
  return app(req, res);
}
