import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 50 },   // 1 นาทีแรก เพิ่มคนเป็น 50
    { duration: '2m', target: 200 },  // 2 นาทีถัดไป เพิ่มคนเป็น 200
    { duration: '2m', target: 500 },  // 2 นาทีถัดไป เพิ่มคนเป็น 500 (อัดหนัก)
    { duration: '1m', target: 0 },    // จบการทดสอบ
  ],
};

export default function () {
  // เปลี่ยนพอร์ตให้ตรงกับที่รันใน docker ps
  http.get('http://localhost:3000/');
  sleep(0.1); // ลดเวลาพักเพื่อให้ส่ง Request ถี่ขึ้น
}