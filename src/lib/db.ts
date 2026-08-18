export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  shelfId: string; // 'reading' | 'to-read' | 'completed' | 'tech' | 'business'
  shelfName: string;
  summary?: string;
  coverUrl?: string;
  coverGradient?: string;
  tags?: string[];
  pageCount?: number;
  rating?: number;
  addedAt: string;
}

export interface Shelf {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export const INITIAL_SHELVES: Shelf[] = [
  { id: 'tech', name: 'Kỹ Thuật & Kiến Trúc', color: 'blue', icon: 'Code2' },
  { id: 'business', name: 'Kinh Doanh & Lãnh Đạo', color: 'emerald', icon: 'TrendingUp' },
  { id: 'reading', name: 'Đang Đọc', color: 'amber', icon: 'Clock' },
  { id: 'to-read', name: 'Muốn Đọc', color: 'purple', icon: 'Bookmark' },
  { id: 'completed', name: 'Đã Đọc Xong', color: 'green', icon: 'CheckCircle2' },
];

export const INITIAL_BOOKS: Book[] = [
  {
    id: 'book-1',
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin (Uncle Bob)',
    isbn: '9780132350884',
    shelfId: 'tech',
    shelfName: 'Kỹ Thuật & Kiến Trúc',
    summary: 'Cuốn sách kinh điển hướng dẫn các nguyên tắc viết code sạch, dễ bảo trì, tối ưu hóa refactoring và unit testing.',
    coverGradient: 'from-emerald-600 to-teal-800',
    tags: ['Software Engineering', 'Clean Code', 'Best Practices'],
    pageCount: 464,
    rating: 5,
    addedAt: new Date().toISOString(),
  },
  {
    id: 'book-2',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    isbn: '9781449373320',
    shelfId: 'tech',
    shelfName: 'Kỹ Thuật & Kiến Trúc',
    summary: 'Phân tích sâu về kiến trúc hệ thống phân tán, cơ chế lưu trữ dữ liệu, replication, partitioning và tính nhất quán (consistency).',
    coverGradient: 'from-blue-600 to-indigo-900',
    tags: ['Architecture', 'Distributed Systems', 'Database'],
    pageCount: 616,
    rating: 5,
    addedAt: new Date().toISOString(),
  },
  {
    id: 'book-3',
    title: 'Atomic Habits (Thay Đổi Tí Hon, Hiệu Quả Bất Ngờ)',
    author: 'James Clear',
    isbn: '9780735211292',
    shelfId: 'business',
    shelfName: 'Kinh Doanh & Lãnh Đạo',
    summary: 'Phương pháp khoa học xây dựng thói quen tốt và loại bỏ thói quen xấu thông qua hệ thống tích lũy 1% mỗi ngày.',
    coverGradient: 'from-amber-600 to-orange-800',
    tags: ['Productivity', 'Self-Help', 'Mindset'],
    pageCount: 320,
    rating: 5,
    addedAt: new Date().toISOString(),
  },
];

// In-memory Global Storage for Development & Test isolation
declare global {
  var __myBookDb: {
    books: Book[];
    shelves: Shelf[];
  } | undefined;
}

if (!global.__myBookDb) {
  global.__myBookDb = {
    books: [...INITIAL_BOOKS],
    shelves: [...INITIAL_SHELVES],
  };
}

export const db = {
  getBooks: () => global.__myBookDb!.books,
  getBookById: (id: string) => global.__myBookDb!.books.find((b) => b.id === id),
  addBook: (book: Omit<Book, 'id' | 'addedAt'>) => {
    const gradients = [
      'from-emerald-600 to-teal-800',
      'from-blue-600 to-indigo-900',
      'from-violet-600 to-purple-900',
      'from-amber-600 to-orange-800',
      'from-rose-600 to-pink-900',
    ];
    const randomGrad = gradients[Math.floor(Math.random() * gradients.length)];

    const newBook: Book = {
      ...book,
      id: `book-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      coverGradient: book.coverGradient || randomGrad,
      addedAt: new Date().toISOString(),
    };
    global.__myBookDb!.books.unshift(newBook);
    return newBook;
  },
  updateBook: (id: string, updates: Partial<Book>) => {
    const index = global.__myBookDb!.books.findIndex((b) => b.id === id);
    if (index === -1) return null;
    global.__myBookDb!.books[index] = { ...global.__myBookDb!.books[index], ...updates };
    return global.__myBookDb!.books[index];
  },
  deleteBook: (id: string) => {
    const index = global.__myBookDb!.books.findIndex((b) => b.id === id);
    if (index === -1) return false;
    global.__myBookDb!.books.splice(index, 1);
    return true;
  },
  getShelves: () => global.__myBookDb!.shelves,
  addShelf: (shelf: Omit<Shelf, 'id'>) => {
    const newShelf: Shelf = {
      ...shelf,
      id: `shelf-${Date.now()}`,
    };
    global.__myBookDb!.shelves.push(newShelf);
    return newShelf;
  },
  resetForTesting: () => {
    global.__myBookDb = {
      books: [...INITIAL_BOOKS],
      shelves: [...INITIAL_SHELVES],
    };
  },
};
