import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../Firebase";
import ArticleCard from "../components/ArticleCard";

export default function BookmarksPage() {
  const { user } = useAuth();
  const [booksmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    async function fetchBookmarks() {
      try {
        const bookmarksRef = collection(db, "users", user.uid, "bookmarks");
        const q = query(bookmarksRef, orderBy("savedAt", "desc"));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setBookmarks(data);
      } catch (err) {
        console.error("Error fetching bookmarks: ", err);
      } finally {
        setLoading(false);
      }
    }
    fetchBookmarks();
  }, [user]);

  if (!user) {
    return (
      <div className="p-6 text-center text-gray-600">
        Please sign in to view your bookmarks.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-600">Loading Bookmarks...</div>
    );
  }

  if (booksmarks.length === 0) {
    return (
      <div className="p-6 text-center text-gray-600">
        You haven't bookmarked any articles yet.
      </div>
    );
  }

  return (
    <div className="p-4 mb-4 grid gap-4">
      {booksmarks.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
