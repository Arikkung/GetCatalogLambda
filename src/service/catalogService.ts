import Redis from "ioredis";
import { CatalogItem } from "../types/catalogTypes";

const redisHost = process.env.REDIS_HOST || "localhost";
const redisPort = process.env.REDIS_PORT
  ? Number(process.env.REDIS_PORT)
  : 6379;
const redis = new Redis(redisPort, redisHost);

export async function getCatalog(): Promise<CatalogItem[]> {
  console.log("Connecting to Redis at:", redisHost, "port:", redisPort);

  try {
    const keys = await redis.keys("catalog:product:*");
    console.log("Product keys found:", keys);

    if (keys.length === 0) {
      console.warn("No products found in Redis.");
      return [];
    }

    const pipeline = redis.multi();
    keys.forEach((key) => pipeline.hgetall(key));
    const results = await pipeline.exec();

    if (!results) {
      console.warn("Redis pipeline returned null results.");
      return [];
    }

    const products = results.map(([err, value]) => value as CatalogItem);

    return products;
  } catch (err) {
    console.error("Redis error:", err);
    throw err;
  }
}