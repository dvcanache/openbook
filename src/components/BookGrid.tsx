import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Book } from '../types';
import { BookOpen, Download } from 'lucide-react';

const BookGrid: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios.get('https://openlibrary.org/subjects/classic_literature.json?limit=12');
        setBooks(response.data.works);
      } catch (error) {
        console.error('Error fetching books:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <section id="books" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Trending Classics</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Explore our most popular free books available for instant reading and download.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {books.map((book) => (
            <div key={book.key} className="glass-card rounded-2xl overflow-hidden group relative">
              <div className="aspect-[2/3] relative overflow-hidden">
                <img 
                  src={`https://covers.openlibrary.org/b/id/${book.cover_id}-L.jpg`}
                  alt={book.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex gap-3">
                    <a 
                      href={`https://openlibrary.org${book.key}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex-1 bg-white/20 backdrop-blur-md text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-white/30 transition-colors"
                    >
                      <BookOpen size={16} /> Read
                    </a>
                    <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
                      <Download size={16} />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-lg text-slate-800 truncate">{book.title}</h3>
                <p className="text-slate-500 text-sm truncate">
                  {book.authors?.map(a => a.name).join(', ') || 'Unknown Author'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookGrid;
