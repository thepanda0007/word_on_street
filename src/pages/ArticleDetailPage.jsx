import { useNavigate, useParams } from "react-router-dom";
import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../Firebase";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function ArticleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);

  useEffect(() => {
    async function fetchArticle() {
      try {
        const docRef = doc(db, "articles", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setArticle(docSnap.data());
        }
      } catch (err) {
        console.error("Error loading article:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchArticle();
  }, [id]);

  useEffect(() => {
    if (!user) return;
    async function checkBookmark() {
      const bookmarkRef = doc(db, "users", user.uid, "bookmarks", id);
      const snap = await getDoc(bookmarkRef);
      setIsBookmarked(snap.exists());
    }
    checkBookmark();
  }, [user, id]);

  async function toggleBookmark() {
    if (!user) {
      alert("Please sign in to bookmark!");
      return;
    }
    setBookmarkLoading(true);
    const bookmarkRef = doc(db, "users", user.uid, "bookmarks", id);

    try {
      if (isBookmarked) {
        await deleteDoc(bookmarkRef);
        setIsBookmarked(false);
      } else {
        await setDoc(bookmarkRef, {
          articleId: id,
          title: article.title,
          description: article.description || "",
          author: article.author,
          savedAt: new Date(),
        });
        setIsBookmarked(true);
      }
    } catch (err) {
      console.error("Bookmark error: ", err);
    } finally {
      setBookmarkLoading(false);
    }
  }

  if (loading) return <p className="p-6">Loading article...</p>;
  if (!article) return <p className="p-6">Article not found</p>;

  return (
    <article className="max-w-3xl mx-auto p-6">
      <button
        className="mb-6 text-sm text-blue-800 hover:underline flex items-center gap-1 cursor-pointer"
        onClick={() => navigate(-1)}
      >
        ← Back to Articles
      </button>

      <h1 className="text-3xl font-bold text-[#2e2a4f]">{article.title}</h1>

      <p className="text-gray-900 mt-2">By {article.author}</p>

      <button
        onClick={toggleBookmark}
        disabled={bookmarkLoading}
        className={`mt-4 px-4 py-2 rounded-none border-2 border-black text-sm font-medium
          ${isBookmarked ? "bg-[#e43c7e] text-white" : "bg-[#2e2a4f] text-white"}
          hover:opacity-90 disabled:opacity-50 cursor-pointer
        `}
      >
        {isBookmarked ? "★ Bookmarked" : "☆ Bookmark"}
      </button>

      <div className="mt-6 text-base leading-relaxed text-black whitespace-pre-line">
        {article.content}
      </div>
    </article>
  );
}
