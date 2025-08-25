import React from "react";
import { useNavigate } from "react-router-dom";

export default function ComingSoonMovies({ movieList }) {
  const navigate = useNavigate();
  const comingSoon = (movieList || []).filter((m) => m.sapChieu);

  if (comingSoon.length === 0) return null;

  return (
    <div className="w-full bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-gradient-to-b from-yellow-600 to-yellow-400 rounded-full"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-yellow-900">Phim Sắp Chiếu</h2>
        </div>

        {/* Grid box phim */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {comingSoon.map((movie) => (
            <div
              key={movie.maPhim}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer border border-transparent hover:border-yellow-400"
              onClick={() => navigate(`/movie/${movie.maPhim}`)}
            >
              {/* Ảnh */}
              <img
                src={movie.hinhAnh}
                alt={movie.tenPhim}
                className="w-full h-56 object-cover"
              />

              {/* Nội dung */}
              <div className="p-4 flex flex-col">
                <h3 className="font-bold text-lg text-green-800 mb-2 line-clamp-2">
                  {movie.tenPhim}
                </h3>
                <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                  {movie.moTa}
                </p>
                <p className="text-xs text-gray-500 mb-4">
                  Khởi chiếu: {movie.ngayKhoiChieu}
                </p>

                {/* Nút đặt vé */}
                <button
                  className="mt-auto bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-200 shadow cursor-pointer w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/movie/${movie.maPhim}`);
                  }}
                >
                   Đặt vé
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
