const products = require("../products.json");

module.exports = (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    if (req.method === "OPTIONS") return res.status(200).end();
    if (req.method !== "GET")
        return res.status(405).json({ success: false, message: "Method not allowed" });

    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=60");
    res.json({ success: true, data: products });
};
