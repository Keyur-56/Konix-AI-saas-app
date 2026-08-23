import React, { useState } from "react";
import { Edit, Hash, Image, Sparkles } from "lucide-react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const GenerateImages = () => {
  const imgStyle = [
    "Realistic",
    "Cartoon",
    "Portrait",
    "3D style",
    "Fantasy",
    "Anime",
  ];

  const [selectedStyle, setSelectedStyle] = useState("Realistic");

  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);

  const [content, setContent] = useState("");

  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const prompt = `Generate an image of ${input} in the style ${selectedStyle}`;

      const { data } = await axios.post(
        "/api/ai/generate-images",
        { prompt },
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

          <h1 className="text-lg sm:text-xl font-semibold">Image Generator</h1>
        </div>

        <p className="mt-5 text-sm font-medium">Describe Your Image</p>

        <textarea
          onChange={(e) => setInput(e.target.value)}
          value={input}
          rows={4}
          className="w-full p-2.5 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:border-[#008ac3] transition"
          placeholder="Describe what you want to see in the image..."
          required
        />

        <p className="mt-4 text-sm font-medium">Style</p>

        <div className="mt-3 flex gap-2 sm:gap-3 flex-wrap">
          {imgStyle.map((item, index) => (
            <span
              onClick={() => setSelectedStyle(item)}
              className={`text-xs sm:text-sm px-3 sm:px-4 py-1.5 border rounded-full cursor-pointer transition-all ${
                selectedStyle === item
                  ? "bg-blue-50 text-blue-700 border-blue-200"
                  : "text-gray-500 border-gray-300 hover:border-blue-300"
              }`}
              key={item}
            >
              {item}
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
            <Image className="w-4 h-4 sm:w-5 sm:h-5" />
          )}
          Generate Image
        </button>
      </form>

      {/* Generated Content */}
      <div className="w-full lg:flex-1 max-w-2xl lg:max-w-lg p-4 sm:p-5 md:p-6 bg-white rounded-lg flex flex-col border border-gray-200 min-h-[300px] sm:min-h-[384px] max-h-[600px] shadow-sm">
        <div className="flex items-center gap-3">
          <Image className="w-4 h-4 sm:w-5 sm:h-5 text-[#008ac3] shrink-0" />
          <h1 className="text-lg sm:text-xl font-semibold">Generated Image</h1>
        </div>
        {!content ? (
          <div className="flex-1 flex justify-center items-center p-4">
            <div className="text-xs sm:text-sm text-center flex flex-col items-center gap-4 sm:gap-5 text-gray-400 max-w-sm">
              <Image className="w-8 h-8 sm:w-9 sm:h-9" />
              <p>Enter a topic & click "Generate image" to get started</p>
            </div>
          </div>
        ) : (
          <div className="mt-3 h-full">
            <img src={content} alt="image" className="w-full h-full" />
          </div>
        )}
      </div>
    </div>
  );
};

export default GenerateImages;
