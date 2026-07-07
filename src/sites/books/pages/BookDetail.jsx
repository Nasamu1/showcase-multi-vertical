import { Link, useParams } from "react-router-dom";
import Reveal from "../../../shared/components/Reveal.jsx";
import BlurText from "../../../shared/reactbits/BlurText.jsx";
import GlowButton from "../../../shared/reactbits/GlowButton.jsx";
import { useToast } from "../../../shared/components/Toast.jsx";
import BookCard from "../components/BookCard.jsx";
import NotifyForm from "../components/NotifyForm.jsx";
import { books, formatUSD } from "../data.js";

export default function BookDetail() {
  const { id } = useParams();
  const toast = useToast();
  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <div className="px-6 pt-40 text-center">
        <h1 className="font-display text-3xl font-bold">Book not found</h1>
        <Link to="/books" className="mt-4 inline-block text-books-400 hover:underline">← Back to the shop</Link>
      </div>
    );
  }

  const moreByGenre = books.filter((b) => b.genre === book.genre && b.id !== id).slice(0, 4);

  return (
    <div className="px-6 pb-10 pt-32">
      <div className="mx-auto max-w-6xl">
        <Link to="/books" className="text-sm text-ink-300 transition hover:text-books-400">← All books</Link>

        <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div className="glass mx-auto w-64 rotate-1 p-3 transition-transform duration-500 hover:rotate-0 sm:w-80">
              <img src={book.cover} alt={`Cover of ${book.title}`} className="aspect-[2/3] w-full rounded-xl object-cover" />
            </div>
          </Reveal>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-books-400">{book.genre}</p>
            <BlurText text={book.title} className="mt-3 font-display text-4xl font-bold sm:text-5xl" as="h1" />
            <p className="mt-2 text-lg text-ink-300">by {book.author}</p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <span className="glass px-3 py-1.5">★ {book.rating}</span>
              <span className="glass px-3 py-1.5">{book.pages} pages</span>
              <span className="glass px-3 py-1.5">Published {book.year}</span>
              <span className={`glass px-3 py-1.5 font-semibold ${book.inStock ? "text-estate-300" : "text-books-300"}`}>
                {book.inStock ? "In stock" : "Out of stock"}
              </span>
            </div>

            <p className="mt-6 max-w-xl leading-relaxed text-ink-200">{book.blurb}</p>
            <p className="mt-6 font-display text-3xl font-bold text-books-400">{formatUSD(book.price)}</p>

            <div className="mt-8">
              {book.inStock ? (
                <GlowButton onClick={() => toast(`"${book.title}" added to your cart (demo).`)}>
                  Add to cart
                </GlowButton>
              ) : (
                <div className="max-w-xl">
                  <NotifyForm defaultBookId={book.id} compact />
                </div>
              )}
            </div>
          </div>
        </div>

        {book.inStock && (
          <Reveal className="mx-auto mt-20 max-w-2xl">
            <NotifyForm defaultBookId={book.id} />
          </Reveal>
        )}

        {moreByGenre.length > 0 && (
          <div className="mt-20">
            <Reveal>
              <h2 className="font-display text-2xl font-bold">More {book.genre.toLowerCase()}</h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {moreByGenre.map((b, i) => (
                <Reveal key={b.id} delay={i * 0.06}>
                  <BookCard book={b} className="h-full" />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
