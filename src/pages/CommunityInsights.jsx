import React, { useState } from "react";
import { AlertCircle } from "lucide-react";
import { ChevronDown } from "lucide-react";


export default function CommunityInsights() {
  // Initial Posts
  const initialPosts = [
    { id: 1, user: "Anon1", content: "Exams stressing me out", hashtags: ["#examStress"], reported: true, reportType: "Spam or misleading" },
    { id: 2, user: "Anon2", content: "Not sleeping properly", hashtags: ["#sleep"], reported: false, reportType: null },
    { id: 3, user: "Anon3", content: "Mera khud khatam hai", hashtags: ["#AI25"], reported: true, reportType: "Harmful or dangerous" },
  ];

  const reportCategories = [
    "Harmful or dangerous",
    "Harassment or bullying",
    "Spam or misleading",
    "Inappropriate content",
    "Other",
  ];

  // Trending (Top 5)
  const trending = [
    { tag: "#examStress", count: 12 },
    { tag: "#sleep", count: 11 },
    { tag: "#AI25", count: 10 },
    { tag: "#anxiety", count: 6 },
    { tag: "#mentalhealth", count: 3 },
  ];

  const [posts, setPosts] = useState(initialPosts);
  const [filter, setFilter] = useState("All");
  const [dropdownForPost, setDropdownForPost] = useState(null);

  // Filter Logic
  const filteredPosts =
    filter === "All" ? posts : posts.filter((p) => p.reported === true);

  // Mark for resolution
  const markForResolution = (id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, reported: false, reportType: null } : p
      )
    );
  };

  // Remove Post
  const removePost = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  // Selecting Report Category (for filtering only — NOT reporting)
  const filterByCategory = (category) => {
    setFilter("Reported");
    setDropdownForPost(null);
    setPosts(
      initialPosts.filter(
        (p) => p.reported === true && p.reportType === category
      )
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-800">Community Insights</h1>
      <p className="text-gray-600">Anonymous posts + trending hashtags</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT SIDE: POSTS */}
        <div className="lg:col-span-2 space-y-6">

          {/* Filters */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                setFilter("All");
                setPosts(initialPosts);
              }}
              className={`px-4 py-2 rounded-full border ${
                filter === "All"
                  ? "bg-[#00D856] text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              All
            </button>

            <div className="relative">
              <button
                onClick={() =>
                setDropdownForPost(dropdownForPost === "filter" ? null : "filter")
                }
            className={`px-4 py-2 rounded-full border flex items-center gap-2 ${
            filter === "Reported"
            ? "bg-[#00D856] text-white" : "bg-white text-gray-800"
            }`}
              >
            Reported

  <ChevronDown
    size={18}
    className={`transition-transform duration-200 ${
      dropdownForPost === "filter" ? "rotate-180" : "rotate-0"
    }`}
  />
</button>


              {/* Report Categories Dropdown */}
              {dropdownForPost === "filter" && (
                <div className="absolute mt-2 bg-white border rounded-lg shadow-lg w-52 z-20">
                  {reportCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => filterByCategory(cat)}
                      className="w-full px-3 py-2 text-left hover:bg-gray-100"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* POSTS LIST */}
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white/70 backdrop-blur-xl rounded-xl p-6 border border-gray-200 shadow-sm"
            >
              <div className="flex justify-between items-start gap-4">

                {/* LEFT SIDE: USER + CONTENT */}
                <div className="flex-1">
                  <div className="font-semibold text-blue-600">{post.user}</div>

                  <p className="text-gray-700 mt-2">{post.content}</p>

                  <div className="flex gap-2 mt-3 flex-wrap">
                    {post.hashtags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-[#00D856] text-white rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Shown ONLY if reported */}
                  {post.reported && (
                    <div className="mt-3 text-sm text-red-600 flex items-center gap-2">
                      <AlertCircle size={16} />
                      Reported as:{" "}
                      <span className="font-semibold">{post.reportType}</span>
                    </div>
                  )}
                </div>

                {/* RIGHT SIDE: ACTION BUTTONS */}
                <div className="flex flex-col gap-2 w-40">

                  {/* Mark for resolution */}
                  {post.reported && (
                    <button
                      onClick={() => markForResolution(post.id)}
                      className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-sm hover:bg-yellow-200"
                    >
                      Mark for resolution
                    </button>
                  )}

                  {/* Remove */}
                  <button
                    onClick={() => removePost(post.id)}
                    className="px-3 py-1 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200"
                  >
                    Remove
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE: TRENDING */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Top 5 Trending</h2>
          <p className="text-gray-500 text-sm">Resets every week</p>

          <div className="bg-white/70 backdrop-blur-xl rounded-xl p-6 border shadow-sm">
            {trending.map((t, i) => (
              <div key={i} className="mb-4 last:mb-0">
                <div className="flex justify-between mb-1">
                  <span className="font-semibold">{t.tag}</span>
                  <span className="font-semibold">{t.count}</span>
                </div>

                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div
                    className="h-3 bg-[#00D856] rounded-full"
                    style={{ width: `${(t.count / trending[0].count) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
