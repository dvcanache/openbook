import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const books = [
  {
    id: 1,
    cover: "https://covers.openlibrary.org/b/id/12547191-L.jpg",
    link: "https://openlibrary.org/works/OL45804W/Frankenstein",
    rotate: [0, -10, 0],
    y: [0, -20, 0],
    duration: 6,
    delay: 0,
    className: "z-20 scale-100"
  },
  {
    id: 2,
    cover: "https://covers.openlibrary.org/b/id/14553168-L.jpg",
    link: "https://openlibrary.org/works/OL468431W/The_Great_Gatsby",
    rotate: [0, 10, 0],
    y: [-20, 0, -20],
    duration: 7,
    delay: 1,
    className: "absolute top-10 -left-20 z-10 scale-90"
  },
  {
    id: 3,
    cover: "https://covers.openlibrary.org/b/id/10603766-L.jpg",
    link: "https://openlibrary.org/works/OL1168007W/Nineteen_Eighty-Four",
    rotate: [0, -5, 0],
    y: [20, 0, 20],
    duration: 8,
    delay: 2,
    className: "absolute -bottom-10 -right-10 z-30 scale-90"
  }
];

const Book3D = ({ book }: { book: typeof books[0] }) => (
  <motion.div
    animate={{
      rotateY: book.rotate,
      y: book.y
    }}
    transition={{
      duration: book.duration,
      repeat: Infinity,
      ease: "easeInOut",
      delay: book.delay
    }}
    className={`relative w-48 h-72 preserve-3d ${book.className}`}
    style={{ transformStyle: 'preserve-3d' }}
  >
    <div className="absolute inset-0 bg-blue-900 rounded-r-lg shadow-2xl transform translate-z-10 flex items-center justify-center overflow-hidden border-l-4 border-white/20">
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent z-10" />
      <img
        src={book.cover}
        alt="Book Cover"
        className="w-full h-full object-cover"
      />
    </div>
    <div className="absolute top-1 bottom-1 right-0 w-8 bg-white transform rotateY(90deg) translate-x-4 origin-right shadow-inner" />
    <div className="absolute inset-0 bg-blue-700 rounded-l-lg transform translate-z-[10px] rotateY(180deg)" />
  </motion.div>
);

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden min-h-screen flex items-center">
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass p-8 rounded-3xl inline-block"
          >
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-slate-800">
              Access Thousands of <span className="text-blue-600">Free Books</span> Instantly.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-slate-600 max-w-lg"
          >
            Discover a world of knowledge with our curated collection of classic and contemporary literature. Free forever.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex gap-4"
          >
            <button className="glass-btn bg-blue-600/80 text-white hover:bg-blue-700/80 border-none flex items-center gap-2">
              Start Reading <ArrowRight className="w-4 h-4" />
            </button>
            <button className="glass-btn">
              Browse Library
            </button>
          </motion.div>
        </div>

        <div className="relative h-[600px] flex items-center justify-center perspective-1000">
          <div className="relative w-full h-full flex items-center justify-center">
            {books.map(book => (
              <a key={book.id} href={book.link} target="_blank" rel="noopener noreferrer" className="block">
                <Book3D book={book} />
              </a>
            ))}
          </div>

          <motion.div
            animate={{ y: [0, 30, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            className="absolute top-20 right-10 glass p-4 rounded-2xl z-40"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">
                4.9
              </div>
              <div>
                <p className="text-sm font-bold">Top Rated</p>
                <p className="text-xs text-slate-500">Community Choice</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
            className="absolute bottom-32 left-10 glass p-4 rounded-2xl z-40"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                10k+
              </div>
              <div>
                <p className="text-sm font-bold">Active Readers</p>
                <p className="text-xs text-slate-500">Join the club</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
