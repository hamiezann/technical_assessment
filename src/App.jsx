import { useEffect, useRef, useState, useCallback } from 'react'
import './App.css'
import Card from './assets/components/Card'
import { fetchRepoList } from './assets/api/connectGithub';

function App() {
  const [repository, setRepository] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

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
      }
      setLoading(false);
    };
    loadRepoList();
  }, [page]);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 to-pink-300 p-6 w-screen ">

      <h1 className='text-2xl font-bold mb-6 text-center'>Most Starred Github Repository in Last 10 Days</h1>
      <div className='max-w-3xl mx-auto space-y-4'>
        {repository.map((repo, i) => i === repository.length - 1 ? (
          <div key={repo.id} ref={lastRepoElement}>
            <Card repository={repo} />
          </div>
        ) : (<Card key={repo.id} repository={repo} />))}
        {loading && (
          <div className="flex justify-center p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div><p className="text-center text-gray-500 ml-2">Loading...</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
