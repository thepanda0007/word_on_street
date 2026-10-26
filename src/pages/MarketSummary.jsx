import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "../Firebase";

export default function MarketSummaryPage() {
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMore, setShowMore] = useState({});

  useEffect(() => {
    async function fetchSummaries() {
      try {
        const q = query(
          collection(db, "market_summaries"),
          orderBy("created_at", "desc"),
          limit(5),
        );

        const querySnapshot = await getDocs(q);

        const fetchedSummaries = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setSummaries(fetchedSummaries);
      } catch (err) {
        console.error("Error fetching market summaries:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchSummaries();
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-600">
        Loading market summary...
      </div>
    );
  }

  if (summaries.length === 0) {
    return (
      <div className="p-6 text-center text-gray-600">
        No market summaries available.
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      {summaries.map((summary) => (
        <div
          key={summary.id}
          className="bg-white rounded-none border-2 border-black p-6 hover:shadow-[4px_4px_0px_0px_#000]"
        >
          <h2 className="text-xl font-bold text-[#2e2a4f]">{summary.date}</h2>

          <p className="mt-4 text-gray-700 whitespace-pre-line leading-relaxed">
            {showMore[summary.id]
              ? summary.summary
              : summary.summary.slice(0, 250) + "..."}
          </p>

          <button
            onClick={() =>
              setShowMore({ ...showMore, [summary.id]: !showMore[summary.id] })
            }
            className="mt-2 text-blue-600 hover:cursor-pointer"
          >
            {showMore[summary.id] ? "Show less" : "Show More"}
          </button>
        </div>
      ))}
    </div>
  );
}
