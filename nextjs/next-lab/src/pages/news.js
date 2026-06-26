import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useSession } from 'next-auth/react';

export async function getServerSideProps() {
  const res = await fetch('https://dummyjson.com/quotes?limit=10');
  const data = await res.json();

  return {
    props: {
      quotes: data.quotes,
    },
  };
}

export default function NewsPage({ quotes }) {
  const { status } = useSession({ required: true });
  const [visibleQuote, setVisibleQuote] = useState(null);

  useEffect(() => {
    if (!quotes || quotes.length === 0) return;

    let currentIndex = 0;
    
    setVisibleQuote(quotes[0]);

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % quotes.length;
      setVisibleQuote(quotes[currentIndex]);
    }, 5000);

    return () => clearInterval(interval);
  }, [quotes]);

  if (status === "loading") return <p className="text-center mt-8 text-shade-50 text-caption">Loading...</p>;

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto relative min-h-screen">
      <Head>
        <title>Latest News & Quotes</title>
      </Head>
      
      <h1 className="text-display-md text-ink mb-6">Live Updates</h1>
      <p className="text-body-lg text-shade-60 mb-8">Stay on this page to receive live quotes via our custom toast system.</p>

      {/* The Custom Toast Notification */}
      {visibleQuote && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl bg-canvas-light text-ink p-6 sm:p-8 rounded-xl shadow-[var(--shadow-level-4)] animate-fade-in border border-hairline-light z-50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl md:text-2xl font-bold text-ink">Incoming Update</h3>
            <span className="flex h-4 w-4 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-pill bg-aloe-10 opacity-75"></span>
              <span className="relative inline-flex rounded-pill h-4 w-4 bg-[#4ade80]"></span>
            </span>
          </div>
          <p className="text-lg md:text-2xl leading-relaxed italic mb-4">"{visibleQuote.quote}"</p>
          <p className="text-sm md:text-base font-semibold text-shade-60 text-right">- {visibleQuote.author}</p>
        </div>
      )}
    </div>
  );
}