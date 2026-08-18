import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
  // Chỉ cho phép reset nếu ở môi trường test hoặc có TEST_API_TOKEN
  const authHeader = request.headers.get('authorization');
  const token = authHeader ? authHeader.replace('Bearer ', '') : '';

  if (
    process.env.NODE_ENV !== 'production' ||
    token === (process.env.TEST_API_TOKEN || 'secret-qa-test-token-2026')
  ) {
    db.resetForTesting();
    return NextResponse.json({
      success: true,
      message: 'Database test đã được reset về trạng thái ban đầu',
    });
  }

  return NextResponse.json(
    { success: false, error: 'Unauthorized reset request' },
    { status: 403 }
  );
}
