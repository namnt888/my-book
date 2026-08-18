import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const shelves = db.getShelves();
  return NextResponse.json({
    success: true,
    data: shelves,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name) {
      return NextResponse.json(
        { success: false, error: 'Tên kệ sách không được để trống' },
        { status: 400 }
      );
    }
    const newShelf = db.addShelf({
      name: body.name,
      color: body.color || 'blue',
      icon: body.icon || 'Bookmark',
    });
    return NextResponse.json(
      { success: true, message: 'Tạo kệ sách thành công', data: newShelf },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}
