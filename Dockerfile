# ใช้ image ของ Nginx เพื่อรันเว็บ
FROM nginx:alpine

# คัดลอกไฟล์ทั้งหมดในโฟลเดอร์ปัจจุบัน เข้าไปไว้ในโฟลเดอร์ที่ Nginx ใช้งาน
COPY . /usr/share/nginx/html

# เปิดพอร์ต 80 เพื่อให้เข้าถึงเว็บได้
EXPOSE 80