import http from 'k6/http';
import { sleep } from 'k6';

// ตั้งค่าพฤติกรรมการยิง
export const options = {
  vus: 10,             // จำนวน Virtual Users (จำลองคนใช้งานพร้อมกัน 10 คน)
  duration: '30s',     // ทดสอบเป็นเวลา 30 วินาที
};

export default function () {
  // เปลี่ยน URL เป็นพอร์ตที่คุณรัน Docker ไว้ (เช่น 8080 หรือ 3000)
  http.get('http://localhost:8080/index.html');
  
  // ให้ผู้ใช้งานแต่ละคนหยุดพัก 1 วินาที เพื่อไม่ให้ยิงเร็วเกินไปจนเครื่องค้างทันที
  sleep(1);
}