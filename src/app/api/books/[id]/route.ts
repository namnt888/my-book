import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const book = db.getBookById(params.id);
  if (!book) {
    return NextResponse.json(
      { success: false, error: 'Không tìm thấy sách' },
      { status: 404 }
    );
  }
  return NextResponse.json({ success: true, data: book });
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const shelves = db.getShelves();
    
    let shelfName = undefined;
    if (body.shelfId) {
      const s = shelves.find((shelf) => shelf.id === body.shelfId);
      if (s) shelfName = s.name;
    }

    const updated = db.updateBook(params.id, {
      ...body,
      ...(shelfName ? { shelfName } : {}),
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy sách để cập nhật' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Cập nhật sách thành công',
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const deleted = db.deleteBook(params.id);
  if (!deleted) {
    return NextResponse.json(
      { success: false, error: 'Không tìm thấy sách để xóa' },
      { status: 404 }
    );
  }
  return NextResponse.json({
    success: true,
    message: 'Đã xóa sách khỏi thư viện',
  });
}
