const axios = require("axios");

const HEADERS = Object.freeze({
    "Accept": "application/json",
    "Content-Type": "application/json",
    "Origin": "https://topup.ebelanja.id",
    "Referer": "https://topup.ebelanja.id/",
    "User-Agent":
        process.env.UPSTREAM_UA ||
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:154.0) Gecko/20100101 Firefox/154.0",
});

const UPSTREAM = process.env.UPSTREAM_BASE || "https://topupservice.belanjapasti.com/v2";

async function createTrx(payload) {
    const r = await axios.post(`${UPSTREAM}/transactions`, payload, {
        headers: HEADERS,
        timeout: 25000,
    });
    return r.data.data;
}

async function checkTrx(transactionId) {
    const r = await axios.post(
        `${UPSTREAM}/transactions/check`,
        { transaction_id: transactionId },
        { headers: HEADERS, timeout: 25000 }
    );
    return r.data.data;
}

const isValidPhone = (p) => {
    if (!p) return false;
    const d = String(p).replace(/\D/g, "");
    return d.length >= 10 && d.length <= 13;
};

module.exports = { createTrx, checkTrx, isValidPhone, HEADERS, UPSTREAM };
