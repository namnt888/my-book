'use client';

import React, { useState, useEffect } from 'react';
import { Book, Shelf } from '@/lib/db';
import {
  BookOpen,
  Plus,
  Sparkles,
  Search,
  Trash2,
  Bookmark,
  Layers,
  CheckCircle2,
  Clock,
  Code2,
  TrendingUp,
  X,
  ChevronDown,
  Hash,
  Library,
  Star,
} from 'lucide-react';

export default function BookManagerApp() {
  const [books, setBooks] = useState<Book[]>([]);
  const [shelves, setShelves] = useState<Shelf[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedShelf, setSelectedShelf] = useState('all');

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    shelfId: 'reading',
    summary: '',
    tags: '',
  });
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  // Fetch books & shelves
  const fetchBooks = async () => {
    try {
      const queryParams = new URLSearchParams();
      if (searchQuery) queryParams.append('q', searchQuery);
      if (selectedShelf !== 'all') queryParams.append('shelfId', selectedShelf);

      const res = await fetch(`/api/books?${queryParams.toString()}`);
      const data = await res.json();
      if (data.success) {
        setBooks(data.data);
      }
    } catch (err) {
      console.error('Lỗi tải danh sách sách:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchShelves = async () => {
    try {
      const res = await fetch('/api/shelves');
      const data = await res.json();
      if (data.success) {
        setShelves(data.data);
      }
    } catch (err) {
      console.error('Lỗi tải kệ sách:', err);
    }
  };

  useEffect(() => {
    fetchShelves();
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [searchQuery, selectedShelf]);

  // AI Auto-Extraction
  const handleAiAutoExtract = async () => {
    if (!formData.isbn && !formData.title) {
      alert('Vui lòng nhập mã ISBN hoặc tên sách để AI phân tích!');
      return;
    }

    setIsAiProcessing(true);
    setStatusMessage('Đang tra cứu cơ sở dữ liệu & tạo tóm tắt thông minh...');

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isbn: formData.isbn,
          rawTitle: formData.title,
        }),
      });
      const data = await res.json();

      if (data.success && data.data) {
        const aiData = data.data;
        setFormData((prev) => ({
          ...prev,
          title: aiData.title || prev.title,
          author: aiData.author || prev.author,
          summary: aiData.summary || prev.summary,
          tags: aiData.tags ? aiData.tags.join(', ') : prev.tags,
          shelfId: aiData.suggestedShelf || prev.shelfId,
        }));
        setStatusMessage('AI đã tự động điền form và tạo tóm tắt thành công!');
      } else {
        setStatusMessage('Không tìm thấy dữ liệu tự động, vui lòng nhập tay.');
      }
    } catch (error) {
      setStatusMessage('Lỗi kết nối máy chủ AI.');
    } finally {
      setIsAiProcessing(false);
    }
  };

  // Submit Add Book
  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.author) {
      alert('Tiêu đề và tác giả là bắt buộc!');
      return;
    }

    try {
      const tagsArray = formData.tags
        ? formData.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : [];

      const res = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          tags: tagsArray,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setIsAddModalOpen(false);
        setFormData({
          title: '',
          author: '',
          isbn: '',
          shelfId: 'reading',
          summary: '',
          tags: '',
        });
        setStatusMessage('');
        fetchBooks();
      } else {
        alert(data.error || 'Lỗi thêm sách');
      }
    } catch (err) {
      console.error(err);
      alert('Lỗi gửi request');
    }
  };

  // Move Shelf
  const handleMoveShelf = async (bookId: string, newShelfId: string) => {
    try {
      const res = await fetch(`/api/books/${bookId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ shelfId: newShelfId }),
      });
      if (res.ok) {
        fetchBooks();
      }
    } catch (err) {
      console.error('Lỗi chuyển kệ:', err);
    }
  };

  // Delete Book
  const handleDeleteBook = async (bookId: string, bookTitle: string) => {
    if (!confirm(`Bạn có chắc muốn xóa cuốn "${bookTitle}" khỏi thư viện?`)) return;

    try {
      const res = await fetch(`/api/books/${bookId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        fetchBooks();
      }
    } catch (err) {
      console.error('Lỗi xóa sách:', err);
    }
  };

  const getShelfIcon = (shelfId: string) => {
    switch (shelfId) {
      case 'tech':
        return <Code2 className="w-3.5 h-3.5 text-sky-400" />;
      case 'business':
        return <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />;
      case 'reading':
        return <Clock className="w-3.5 h-3.5 text-amber-400" />;
      case 'to-read':
        return <Bookmark className="w-3.5 h-3.5 text-purple-400" />;
      case 'completed':
        return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />;
      default:
        return <BookOpen className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/20 selection:text-emerald-300">
      {/* Top Header */}
      <header className="border-b border-slate-800/80 bg-[#0c1222]/80 backdrop-blur-md sticky top-0 z-40" data-testid="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-slate-950 shadow-md shadow-emerald-500/20 font-bold">
              <Library className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-sm font-semibold tracking-tight text-white" data-testid="app-title">
                  My Book Manager
                </h1>
                <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Playwright QA
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Thư viện cá nhân thông minh & Khung kiểm thử tự động</p>
            </div>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            data-testid="add-book-modal-btn"
            className="inline-flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 text-xs font-semibold px-3.5 py-2 rounded-lg transition shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Sách Mới</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Metric Overview Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-8">
          <div className="bg-[#0f172a]/60 border border-slate-800/80 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-slate-400">Tổng đầu sách</p>
              <p className="text-2xl font-bold text-white mt-0.5" data-testid="stats-total-books">{books.length}</p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-slate-800/60 flex items-center justify-center text-slate-400">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>

          <div className="bg-[#0f172a]/60 border border-slate-800/80 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-slate-400">Kệ phân loại</p>
              <p className="text-2xl font-bold text-emerald-400 mt-0.5" data-testid="stats-total-shelves">{shelves.length}</p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Layers className="w-4 h-4" />
            </div>
          </div>

          <div className="bg-[#0f172a]/60 border border-slate-800/80 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-slate-400">Tóm tắt bởi AI</p>
              <p className="text-2xl font-bold text-indigo-400 mt-0.5" data-testid="stats-ai-summaries">
                {books.filter((b) => b.summary).length}
              </p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          <div className="bg-[#0f172a]/60 border border-slate-800/80 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-slate-400">Đã đọc xong</p>
              <p className="text-2xl font-bold text-teal-400 mt-0.5">
                {books.filter((b) => b.shelfId === 'completed').length}
              </p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#0f172a]/50 border border-slate-800/80 rounded-xl p-2.5 mb-7 flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tiêu đề, tác giả, ISBN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="search-input"
              className="w-full bg-slate-950/80 border border-slate-800 text-slate-100 rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-emerald-500 transition placeholder:text-slate-500"
            />
          </div>

          {/* Clean Segmented Tabs */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto" data-testid="shelf-filter-tabs">
            <button
              onClick={() => setSelectedShelf('all')}
              data-testid="shelf-tab-all"
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                selectedShelf === 'all'
                  ? 'bg-slate-100 text-slate-900 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              Tất Cả ({books.length})
            </button>
            {shelves.map((shelf) => (
              <button
                key={shelf.id}
                onClick={() => setSelectedShelf(shelf.id)}
                data-testid={`shelf-tab-${shelf.id}`}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center space-x-1.5 ${
                  selectedShelf === shelf.id
                    ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {getShelfIcon(shelf.id)}
                <span>{shelf.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Books Grid */}
        {loading ? (
          <div className="text-center py-20 text-slate-500 text-xs">Đang tải thư viện sách...</div>
        ) : books.length === 0 ? (
          <div className="text-center py-16 bg-[#0f172a]/30 border border-slate-800/80 rounded-2xl" data-testid="empty-books-state">
            <div className="w-11 h-11 rounded-full bg-slate-800/80 mx-auto flex items-center justify-center text-slate-400 mb-2.5">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-200">Không tìm thấy sách nào</h3>
            <p className="text-xs text-slate-500 mt-1">Hãy thử tìm kiếm với từ khóa khác hoặc bấm thêm sách mới.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" data-testid="books-grid">
            {books.map((book) => (
              <div
                key={book.id}
                data-testid={`book-card-${book.id}`}
                className="bg-[#0f172a]/80 border border-slate-800 hover:border-slate-700/80 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-xl hover:shadow-black/40 group"
              >
                {/* Book Card Top Banner / Visual Spine */}
                <div className={`h-2.5 bg-gradient-to-r ${book.coverGradient || 'from-emerald-500 to-teal-700'}`} />

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Shelf Pill & ISBN */}
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-slate-950 text-slate-300 text-[11px] font-medium rounded-md border border-slate-800"
                        data-testid="book-shelf-badge"
                      >
                        {getShelfIcon(book.shelfId)}
                        <span>{book.shelfName}</span>
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">ISBN: {book.isbn}</span>
                    </div>

                    {/* Title & Author */}
                    <h3 className="font-semibold text-sm text-slate-100 line-clamp-2 leading-snug group-hover:text-emerald-400 transition" data-testid="book-title">
                      {book.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1" data-testid="book-author">
                      Tác giả: <span className="text-slate-300 font-medium">{book.author}</span>
                    </p>

                    {/* AI Summary Block */}
                    {book.summary && (
                      <div className="mt-3.5 bg-slate-950/70 p-3 rounded-lg border border-slate-800/80 text-xs">
                        <div className="flex items-center space-x-1.5 text-[10px] font-medium text-indigo-400 mb-1">
                          <Sparkles className="w-3 h-3" />
                          <span>AI Tóm tắt nội dung</span>
                        </div>
                        <p className="text-[11px] text-slate-300 line-clamp-3 leading-relaxed" data-testid="book-summary">
                          {book.summary}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  {book.tags && book.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3.5">
                      {book.tags.map((t, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center text-[10px] bg-slate-950 text-slate-400 px-2 py-0.5 rounded border border-slate-800/80"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Controls */}
                <div className="px-5 py-3 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] text-slate-400">Kệ:</span>
                    <div className="relative inline-block">
                      <select
                        value={book.shelfId}
                        onChange={(e) => handleMoveShelf(book.id, e.target.value)}
                        data-testid={`change-shelf-select-${book.id}`}
                        className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-md pl-2 pr-6 py-1 focus:outline-none focus:border-emerald-500 appearance-none cursor-pointer"
                      >
                        {shelves.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3 h-3 text-slate-400 absolute right-1.5 top-2 pointer-events-none" />
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteBook(book.id, book.title)}
                    data-testid={`delete-book-btn-${book.id}`}
                    className="inline-flex items-center space-x-1 text-slate-400 hover:text-rose-400 text-xs px-2 py-1 rounded hover:bg-rose-950/20 transition"
                    title="Xóa sách"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Xóa</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal Add Book */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#0f172a] border border-slate-800 w-full max-w-lg rounded-2xl p-6 shadow-2xl relative" data-testid="add-book-modal">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h2 className="text-sm font-semibold text-white">Thêm Sách Mới & Tra Cứu AI</h2>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                data-testid="btn-close-modal"
                className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* AI Auto-extract Bar */}
            <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl mb-4">
              <label className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider block mb-1.5">
                Quét mã ISBN hoặc Nhập tên để AI tự động điền form:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="VD: 9780132350884 hoặc 'Clean Code'"
                  value={formData.isbn}
                  onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
                  data-testid="input-isbn"
                  className="flex-1 bg-slate-900 border border-slate-800 text-xs text-white rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-500 transition placeholder:text-slate-600"
                />
                <button
                  type="button"
                  onClick={handleAiAutoExtract}
                  disabled={isAiProcessing}
                  data-testid="btn-ai-auto-extract"
                  className="inline-flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-semibold px-3 py-2 rounded-lg text-xs transition disabled:opacity-50"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isAiProcessing ? 'Đang phân tích...' : 'AI Điền Form'}</span>
                </button>
              </div>
              {statusMessage && (
                <p className="text-[11px] text-emerald-300 mt-2 font-medium" data-testid="ai-status-msg">
                  {statusMessage}
                </p>
              )}
            </div>

            <form onSubmit={handleAddBook} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-300 mb-1 font-medium">Tiêu Đề Sách *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  data-testid="input-title"
                  placeholder="Nhập tên sách..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-medium">Tác Giả *</label>
                <input
                  type="text"
                  required
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  data-testid="input-author"
                  placeholder="Tên tác giả..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-medium">Kệ Sách</label>
                <div className="relative">
                  <select
                    value={formData.shelfId}
                    onChange={(e) => setFormData({ ...formData, shelfId: e.target.value })}
                    data-testid="select-shelf"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500 appearance-none cursor-pointer"
                  >
                    {shelves.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-medium">Tóm Tắt Nội Dung (AI Generated)</label>
                <textarea
                  rows={3}
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  data-testid="textarea-summary"
                  placeholder="Tóm tắt ngắn gọn nội dung cuốn sách..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-medium">Thẻ / Tags (cách nhau bằng dấu phẩy)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  data-testid="input-tags"
                  placeholder="Software, Habits, Productivity"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex justify-end space-x-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 font-medium transition"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  data-testid="btn-submit-book"
                  className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-bold transition shadow-sm"
                >
                  Lưu Sách
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
