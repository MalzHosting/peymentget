const { checkTrx } = require("../lib/upstream");

module.exports = async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") return res.status(200).end();
    if (req.method !== "POST")
        return res.status(405).json({ success: false, message: "Method not allowed" });

    try {
        const { transaction_id } = req.body || {};

        if (!transaction_id) {
            return res.status(400).json({
                success: false,
                message: "transaction_id (pay_xxx) wajib diisi. BUKAN order_id, BUKAN user_id.",
                hint: {
                    transaction_id: "pay_xxx — ini yang dipakai untuk cek",
                    order_id: "8 digit — untuk invoice, tidak bisa cek",
                    user_id: "nomor DANA — bukan identifier cek",
                },
            });
        }

        if (!/^pay_[A-Za-z0-9]+$/.test(transaction_id)) {
            return res.status(400).json({
                success: false,
                message: "transaction_id harus berformat 'pay_xxx'. Contoh: pay_3eum1rJMqu3470",
            });
        }

        const data = await checkTrx(transaction_id);

        res.json({
            success: true,
            data: {
                transaction_id,
                status: data.status,
                paid_at: data.paid_at || null,
            },
        });
    } catch (error) {
        console.error("check-transaction:", error?.response?.data || error.message);
        res.status(500).json({
            success: false,
            message: "Gagal cek transaksi",
        });
    }
};