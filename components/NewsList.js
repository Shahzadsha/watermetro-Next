import newsData from "@/data/news.json";

export default function NewsList() {
  return (
    <div className="grid gap-6 mt-6">
      {newsData.data.map((news) => (
        <div 
          key={news.id} 
          className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-sky-100"
        >
          <h2 className="text-2xl font-semibold text-sky-700 mb-2">
            {news.title}
          </h2>
          <p className="text-gray-600 mb-3">{news.shortDescription}</p>
          {news.AuthorName && (
            <p className="text-sm text-gray-500">
              By {news.AuthorName}
            </p>
          )}
          <p className="text-xs text-gray-400 mt-2">
            Published: {new Date(news.publishedAt).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}