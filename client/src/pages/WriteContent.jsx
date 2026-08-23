import { Edit, Sparkles } from "lucide-react";
import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import Markdown from "react-markdown";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const WriteContent = () => {
  const contentLen = [
    { length: 800, text: "Short (500-800 words)" },
    { length: 1200, text: "Medium (800-1200 words)" },
    { length: 1500, text: "Long (1200+ words)" },
  ];

  const [selectedLen, setSelectedLen] = useState(contentLen[0]);

  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);

  const [content, setContent] = useState("");

  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const prompt = `
Write a complete and detailed article about "${input}".

Requirements:
- Start with an engaging introduction.
- Use clear headings and subheadings.
- Explain the topic thoroughly.
- Include practical examples where useful.
- Cover the important concepts in detail.
- Include a practical strategy section.
- End with a proper conclusion.
- Do not stop halfway through the article.
- Do not summarize the article instead of writing it.
- Write approximately ${selectedLen.length} words.
`;

      const { data } = await axios.post(
        "/api/ai/write-content",
        { prompt, length: selectedLen.length },
        {
          headers: {
            Authorization: `Bearer ${await getToken()}`,
          },
        },
      );

      if (data.success) {
        setContent(data.content);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return (
    <div className="h-full overflow-y-auto p-3 sm:p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row items-stretch lg:items-start gap-4 sm:gap-5 text-slate-700">
      {/* Configuration */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full lg:flex-1 max-w-2xl lg:max-w-lg p-4 sm:p-5 md:p-6 bg-white rounded-lg border border-gray-200 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#008ac3] shrink-0" />

          <h1 className="text-lg sm:text-xl font-semibold">
            Content Configuration
          </h1>
        </div>

        <p className="mt-5 text-sm font-medium">Content Topic</p>

        <input
          onChange={(e) => setInput(e.target.value)}
          value={input}
          type="text"
          className="w-full p-2.5 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:border-[#008ac3] transition"
          placeholder="The future of AI..."
          required
        />

        <p className="mt-4 text-sm font-medium">Content Length</p>

        <div className="mt-3 flex gap-2 sm:gap-3 flex-wrap">
          {contentLen.map((item, index) => (
            <span
              onClick={() => setSelectedLen(item)}
              className={`text-xs sm:text-sm px-3 sm:px-4 py-1.5 border rounded-full cursor-pointer transition-all ${
                selectedLen.text === item.text
                  ? "bg-blue-50 text-blue-700 border-blue-200"
                  : "text-gray-500 border-gray-300 hover:border-blue-300"
              }`}
              key={index}
            >
              {item.text}
            </span>
          ))}
        </div>

        <button
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#226bff] to-[#008ac3] text-white px-4 py-2.5 mt-6 text-sm rounded-lg cursor-pointer hover:opacity-90 transition"
        >
          {loading ? (
            <span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin"></span>
          ) : (
            <Edit className="w-4 h-4 sm:w-5 sm:h-5" />
          )}
          Generate Content
        </button>
      </form>

      {/* Generated Content */}
      <div className="w-full lg:flex-1 max-w-2xl lg:max-w-lg p-4 sm:p-5 md:p-6 bg-white rounded-lg flex flex-col border border-gray-200 min-h-[300px] sm:min-h-[384px] max-h-[600px] shadow-sm">
        <div className="flex items-center gap-3">
          <Edit className="w-4 h-4 sm:w-5 sm:h-5 text-[#008ac3] shrink-0" />

          <h1 className="text-lg sm:text-xl font-semibold">
            Generated Content
          </h1>
        </div>

        {!content ? (
          <div className="flex-1 flex justify-center items-center p-4">
            <div className="text-xs sm:text-sm text-center flex flex-col items-center gap-4 sm:gap-5 text-gray-400 max-w-sm">
              <Edit className="w-8 h-8 sm:w-9 sm:h-9" />
              <p>Enter a topic & click "Generate content" to get started</p>
            </div>
          </div>
        ) : (
          <div className="mt-3 h-full overflow-y-scroll text-sm text-slate-600">
            <div className=".reset-tw">
              <Markdown>{content}</Markdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WriteContent;
