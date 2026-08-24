import { useNavigate } from "react-router-dom";

export default function ArticleCard({ article }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/article/${article.id}`)}
      className="bg-white p-6 rounded-lg border border-[#e8c5d0]
       shadow shadow-[#cfc8ef]/50
       cursor-pointer hover:shadow-xl transition"
    >
      <h2 className="text-xl font-bold text-[#2e2a4f]">{article.title}</h2>
      <p className="text-gray=600 mt-2">{article.description}</p>
      <div className="mt-4 text-sm text-gray-500">By {article.author}</div>
    </div>
  );
}
