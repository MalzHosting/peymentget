# paymentmalzxv1

Base URL: https://paymentmalzxv1.vercel.app

## Deploy
1. Upload folder ini ke repo GitHub baru (tanpa folder .git lama).
2. Vercel -> Add New Project -> pilih repo -> **Project Name: paymentmalzxv1** -> Deploy.

Nomor DANA tujuan: 085188502159 (diganti lewat env `DANA_NUMBER` bila perlu).

## Endpoint
- GET  /api/products
- POST /api/create-transaction  { "product_detail_id": 642, "ref": "ORDER-123" }
- POST /api/check-transaction   { "transaction_id": "pay_xxx" }
