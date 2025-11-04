# 🧩 Postman Mock Demo with JSON Server

## 🚀 Install & Run

```bash
npm install
npm start
```

เปิดเบราว์เซอร์ที่  
👉 http://localhost:3000/users  
👉 http://localhost:3000/orders  

---

## 🌐 Deploy (Render)
1. Push ขึ้น GitHub
2. เข้า [https://render.com](https://render.com)
3. Create New → Web Service → Connect Repo
4. Build Command: `npm install`
5. Start Command: `npm start`
6. รอ Deploy เสร็จ → ได้ URL เช่น  
   https://postman-mock-demo.onrender.com

---

## 💡 Example Endpoints

| Method | Endpoint | Description |
|--------|-----------|--------------|
| GET | /users | ดึงรายชื่อผู้ใช้ทั้งหมด |
| GET | /orders | ดึงรายการสั่งซื้อทั้งหมด |
| POST | /orders | เพิ่มคำสั่งซื้อใหม่ |
| GET | /health | ตรวจสอบสถานะเซิร์ฟเวอร์ |
