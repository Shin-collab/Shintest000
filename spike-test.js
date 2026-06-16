import http from 'k6/http';
import { sleep } from 'k6';

// การตั้งค่านี้เน้นการอัดโหลดจำนวนมากในเวลาอันสั้น
export const options = {
  stages: [
    { duration: '10s', target: 100 },  // 10 วินาทีแรก อัดไป 100 คน
    { duration: '10s', target: 500 },  // 10 วินาทีถัดไป อัดไป 500 คน
    { duration: '10s', target: 1000 }, // 10 วินาทีถัดไป อัดไป 1000 คน (จุดนี้ระบบมักจะล่ม)
    { duration: '30s', target: 1000 }, // รักษาระดับไว้ 30 วินาที
  ],
};

export default function () {
  // เปลี่ยน URL เป็นที่อยู่ของเว็บคุณ
  http.get('http://localhost:3000/');
  sleep(0.05); // ลดเวลาพักให้น้อยที่สุดเพื่อให้ยิงคำสั่งได้ถี่ขึ้น
}