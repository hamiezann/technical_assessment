import { useEffect, useRef, useState, useCallback } from 'react'
import './App.css'
import Card from './assets/components/Card'
import { fetchRepoList } from './assets/api/connectGithub';

function App() {
  const [repository, setRepository] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [error, setError] = useState(null);

  const obs = useRef();
  const lastRepoElement = useCallback((node) => {
    if (loading) return;

    if (obs.current) obs.current.disconnect();

    obs.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        setPage((prev) => prev + 1);
      }
    });

    if (node) obs.current.observe(node);
  }, [loading, hasMore]);

  useEffect(() => {
    const loadRepoList = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchRepoList(page);
        setRepository((prev) => {
          // prevent duplicate ids added to the list
          const currIds = new Set(prev.map(repo => repo.id));
          const uniqueNewIds = result.items.filter(item => !currIds.has(item.id));
          return [...prev, ...uniqueNewIds];
        });
        setHasMore(result.items.length > 0);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
      setLoading(false);
    };
    loadRepoList();
  }, [page]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-300 w-screen relative">
      <header className={`
        sticky top-0 z-50 w-full transition-all duration-300 ease-in-out px-6
        ${scrolled ? 'py-2 bg-blue-600/80 backdrop-blur-md shadow-lg' : 'py-10 bg-transparent'}
      `}>
        <h1 className={`
          text-center tracking-tight transition-all duration-300 font-extrabold
          ${scrolled ? 'text-lg sm:text-lg' : 'text-3xl md:text-4xl'}
        `}>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white">
            Trending Repositories
          </span>
          <span className={`
            block text-blue-100 font-medium uppercase tracking-widest transition-all duration-300 mt-2
            ${scrolled ? 'text-[10px] mt-0 opacity-80' : 'text-sm md:text-base mt-2 opacity-90'}
          `}>
            Most starred in the last 10 days
          </span>
        </h1>
      </header>
      <div className={`max-w-3xl mx-auto space-y-4 px-6 pb-10 transition-all duration-300 ${scrolled ? 'mt-4' : 'mt-0'}`}>
        {repository.map((repo, i) => i === repository.length - 1 ? (
          <div key={repo.id} ref={lastRepoElement}>
            <Card repository={repo} />
          </div>
        ) : (<Card key={repo.id} repository={repo} />))}
        {loading && (
          <div className="flex justify-center p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div><p className="text-center text-white ml-2">Loading...</p>
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-300 text-red-900 p-6 rounded-lg flex flex-col items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-center font-medium text-base">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-1 text-sm bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors font-medium"
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
