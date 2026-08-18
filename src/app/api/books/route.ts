import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { z } from 'zod';

const CreateBookSchema = z.object({
  title: z.string().min(1, 'Tiêu đề sách không được để trống'),
  author: z.string().min(1, 'Tác giả không được để trống'),
  isbn: z.string().default('N/A'),
  shelfId: z.string().default('reading'),
  shelfName: z.string().optional(),
  summary: z.string().optional(),
  coverUrl: z.string().optional(),
  tags: z.array(z.string()).optional(),
  rating: z.number().min(1).max(5).optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q')?.toLowerCase() || '';
  const shelfId = searchParams.get('shelfId') || 'all';

  let books = db.getBooks();

  if (shelfId !== 'all') {
    books = books.filter((b) => b.shelfId === shelfId);
  }

  if (q) {
    books = books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.isbn.toLowerCase().includes(q) ||
        b.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }

  return NextResponse.json({
    success: true,
    count: books.length,
    data: books,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = CreateBookSchema.parse(body);

    const shelves = db.getShelves();
    const matchedShelf = shelves.find((s) => s.id === validated.shelfId);
    const shelfName = matchedShelf ? matchedShelf.name : '📖 Đang Đọc';

    const newBook = db.addBook({
      ...validated,
      shelfName,
      coverUrl:
        validated.coverUrl ||
        'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&auto=format&fit=crop&q=60',
      tags: validated.tags || ['General'],
      rating: validated.rating || 5,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Thêm sách thành công',
        data: newBook,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.errors || error.message || 'Dữ liệu không hợp lệ',
      },
      { status: 400 }
    );
  }
}
