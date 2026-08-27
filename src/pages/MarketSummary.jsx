import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "../Firebase";

export default function MarketSummaryPage() {
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSummaries() {
      try {
        const q = query(
          collection(db, "market_summaries"),
          orderBy("created_at", "desc"),
          limit(3),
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
        <div key={summary.id} className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#2e2a4f]">{summary.date}</h2>

          <p className="mt-4 text-gray-700 whitespace-pre-line leading-relaxed">
            {summary.summary}
          </p>
        </div>
      ))}
    </div>
  );
}
