const { createTrx } = require("../lib/upstream");

// Nomor DANA penerima (tetap). Bisa diganti lewat env DANA_NUMBER di Vercel.
const DANA_NUMBER = process.env.DANA_NUMBER || "085188502159";

const db = require("../products.json");
const ALL = [...db.products.promo, ...db.products.non_promo];

const findById = (id) => ALL.find((p) => p.id === Number(id)) || null;

module.exports = async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") return res.status(200).end();
    if (req.method !== "POST")
        return res.status(405).json({ success: false, message: "Method not allowed" });

    try {
        const { product_detail_id, ref = "" } = req.body || {};

        if (!product_detail_id) {
            return res.status(400).json({
                success: false,
                message: "product_detail_id wajib diisi (ambil dari /api/products).",
            });
        }

        const produk = findById(product_detail_id);
        if (!produk) {
            return res.status(400).json({
                success: false,
                message: `product_detail_id ${product_detail_id} tidak dikenal.`,
            });
        }

        // Harga selalu dari server, metode selalu QRIS, tujuan selalu DANA_NUMBER.
        const finalPrice = (produk.prices && produk.prices.qris) ?? produk.price;

        const data = await createTrx({
            user_id: DANA_NUMBER,
            product_detail_id: produk.id,
            payment_method: "qris",
            customer_id: "",
            voucher_code: "",
            voucher_amount: 0,
            discounted_price: 0,
            price: finalPrice,
        });

        res.json({
            success: true,
            data: {
                transaction_id: data.transaction_id,
                order_id: data.order_id,
                ref: String(ref).slice(0, 100),
                product_code: produk.code,
                product_name: produk.name,
                amount: finalPrice,
                qr_code_url: data.qr_code_url,
                transaction_at: data.transaction_at,
            },
        });
    } catch (error) {
        console.error("create-transaction:", error?.response?.data || error.message);
        res.status(500).json({
            success: false,
            message: "Gagal membuat transaksi",
        });
    }
};
