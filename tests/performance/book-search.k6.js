import http from 'k6/http';
import { check, sleep } from 'k6';

// Cấu hình kịch bản tải k6
export const options = {
  stages: [
    { duration: '10s', target: 10 }, // Ramp up 10 người dùng trong 10s
    { duration: '20s', target: 20 }, // Duy trì 20 người dùng tìm kiếm liên tục
    { duration: '10s', target: 0 },  // Ramp down về 0
  ],
  thresholds: {
    // 95% request phải có thời gian phản hồi < 300ms
    http_req_duration: ['p(95)<300'],
    // Tỷ lệ lỗi cho phép < 1%
    http_req_failed: ['rate<0.01'],
  },
};

const BASE_URL = __ENV.TARGET_URL || 'http://localhost:3000';

export default function () {
  // 1. Tìm kiếm sách
  const searchRes = http.get(`${BASE_URL}/api/books?q=clean`);
  check(searchRes, {
    'Search API status is 200': (r) => r.status === 200,
    'Search response time < 200ms': (r) => r.timings.duration < 200,
  });

  sleep(1);

  // 2. Lấy danh sách kệ sách
  const shelvesRes = http.get(`${BASE_URL}/api/shelves`);
  check(shelvesRes, {
    'Shelves API status is 200': (r) => r.status === 200,
  });

  sleep(1);
}
