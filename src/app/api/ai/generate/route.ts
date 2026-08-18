import { NextResponse } from 'next/server';
import { analyzeBookWithAI } from '@/lib/gemini';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { isbn, rawTitle } = body;

    if (!isbn && !rawTitle) {
      return NextResponse.json(
        { success: false, error: 'Vui lòng cung cấp mã ISBN hoặc Tên sách' },
        { status: 400 }
      );
    }

    const aiResult = await analyzeBookWithAI({ isbn, rawTitle });

    return NextResponse.json({
      success: true,
      message: 'AI phân tích và trích xuất thành công',
      data: aiResult,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Lỗi xử lý AI' },
      { status: 500 }
    );
  }
}
