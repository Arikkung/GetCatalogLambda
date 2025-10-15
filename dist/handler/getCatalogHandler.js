"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const catalogService_1 = require("../service/catalogService");
const handler = async (event) => {
    console.log("Lambda invoked. Event:", JSON.stringify(event));
    try {
        const catalog = await (0, catalogService_1.getCatalog)();
        console.log("Catalog fetched:", JSON.stringify(catalog));
        return {
            statusCode: 200,
            body: JSON.stringify(catalog),
            headers: { "Content-Type": "application/json" },
        };
    }
    catch (error) {
        console.error("Error fetching catalog:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Error fetching catalog" }),
        };
    }
};
exports.handler = handler;
