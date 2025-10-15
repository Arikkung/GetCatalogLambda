import { APIGatewayProxyHandler } from "aws-lambda";
import { getCatalog } from "../service/catalogService";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Lambda invoked. Event:", JSON.stringify(event));

  try {
    const catalog = await getCatalog();
    console.log("Catalog fetched:", JSON.stringify(catalog));

    return {
      statusCode: 200,
      body: JSON.stringify(catalog),
      headers: { "Content-Type": "application/json" },
    };
  } catch (error) {
    console.error("Error fetching catalog:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Error fetching catalog" }),
    };
  }
};