import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";

export default function NewsPage() {
  const allNews = useQuery(api.news.getAllNews) || [];
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredNews = selectedCategory === "all" 
    ? allNews 
    : allNews.filter(item => item.category === selectedCategory);

  const categories = [
    { id: "all", label: "All", icon: "📰" },
    { id: "news", label: "News", icon: "📰" },
    { id: "event", label: "Events", icon: "📅" },
    { id: "announcement", label: "Announcements", icon: "📢" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">News & Events</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Stay updated with the latest news, events, and announcements from Excellence University.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center mb-8">
        <div className="bg-white rounded-xl shadow-lg p-2 flex space-x-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === category.id
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Articles"
          value={allNews.length.toString()}
          icon="📰"
          color="bg-blue-500"
        />
        <StatCard
          title="News"
          value={allNews.filter(item => item.category === "news").length.toString()}
          icon="📰"
          color="bg-green-500"
        />
        <StatCard
          title="Events"
          value={allNews.filter(item => item.category === "event").length.toString()}
          icon="📅"
          color="bg-purple-500"
        />
        <StatCard
          title="Announcements"
          value={allNews.filter(item => item.category === "announcement").length.toString()}
          icon="📢"
          color="bg-orange-500"
        />
      </div>

      {/* News Grid */}
      {filteredNews.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📰</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
          <p className="text-gray-600">
            {selectedCategory === "all" 
              ? "No news articles have been published yet." 
              : `No ${selectedCategory} articles found.`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((item) => (
            <NewsCard key={item._id} news={item} />
          ))}
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
          <span className="text-white text-xl">{icon}</span>
        </div>
      </div>
    </div>
  );
}

function NewsCard({ news }: any) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "news":
        return "bg-blue-100 text-blue-700";
      case "event":
        return "bg-green-100 text-green-700";
      case "announcement":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "news":
        return "📰";
      case "event":
        return "📅";
      case "announcement":
        return "📢";
      default:
        return "📰";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
        <div className="text-6xl">{getCategoryIcon(news.category)}</div>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(news.category)}`}>
            {news.category.charAt(0).toUpperCase() + news.category.slice(1)}
          </span>
          <span className="text-sm text-gray-500">
            {new Date(news.publishDate).toLocaleDateString()}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{news.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{news.excerpt}</p>
        
        {news.eventDate && (
          <div className="flex items-center space-x-2 mb-4 text-sm text-gray-500">
            <span>📅</span>
            <span>Event Date: {new Date(news.eventDate).toLocaleDateString()}</span>
          </div>
        )}
        
        {news.eventLocation && (
          <div className="flex items-center space-x-2 mb-4 text-sm text-gray-500">
            <span>📍</span>
            <span>{news.eventLocation}</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">By {news.author}</span>
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            Read More →
          </button>
        </div>
      </div>
    </div>
  );
}
