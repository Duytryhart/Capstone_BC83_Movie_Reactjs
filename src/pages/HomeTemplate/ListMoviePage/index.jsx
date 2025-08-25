import { useEffect, useState, useRef } from "react";
import Movie from "./Movie";
import { useSelector, useDispatch } from "react-redux";
import { fetchListMovie } from "./slice";
import { movieAPI } from "../../../services/api";
import { FaStar } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";

export default function ListMoviePage() {
  const { data } = useSelector((state) => state.listMovieSlice);
  const dispatch = useDispatch();
  const sliderRef = useRef(null);
  const navigate = useNavigate();

  // State cho tabs
  const [activeTab, setActiveTab] = useState("dangChieu"); // dangChieu, sapChieu, phimHay

  // Khai báo movieList trước
  const movieList = data || [];

  // Lọc phim theo từng loại
  const nowShowing = movieList.filter((m) => m.dangChieu); // Phim đang chiếu
  const comingSoon = movieList.filter((m) => m.sapChieu); // Phim sắp chiếu
  const hotMovies = movieList.filter((m) => m.hot); // Phim hay

  // Banner state
  const [banners, setBanners] = useState([]);
  const [bannerMovies, setBannerMovies] = useState([]);
  const [bannerLoading, setBannerLoading] = useState(true);
  const [bannerError, setBannerError] = useState(null);
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    dispatch(fetchListMovie());
    movieAPI.getBanners()
      .then((res) => {
        const bannerData = res.data.content;
        setBanners(bannerData);

        const fetchMovieDetails = async () => {
          try {
            const moviePromises = bannerData.map(banner =>
              movieAPI.getMovieDetail(banner.maPhim).then(res => res.data.content).catch(() => null)
            );
            const movieDetails = await Promise.all(moviePromises);
            setBannerMovies(movieDetails.filter(m => m !== null));
            setBannerLoading(false);
          } catch {
            setBannerError("Không thể tải thông tin phim");
            setBannerLoading(false);
          }
        };

        fetchMovieDetails();
      })
      .catch(() => {
        setBannerError("Không thể tải banner");
        setBannerLoading(false);
      });
  }, [dispatch]);


  useEffect(() => {
    if (banners.length > 1) {
      const interval = setInterval(() => {
        setCurrentBanner((prev) => (prev + 1) % banners.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [banners]);

  // Điều khiển banner
  const handlePrevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };
  const handleNextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  // Render movies theo tab active
  const renderMoviesForActiveTab = () => {
    let moviesToShow = [];
    
    switch (activeTab) {
      case "dangChieu":
        moviesToShow = nowShowing;
        break;
      case "sapChieu":
        moviesToShow = comingSoon;
        break;
      case "phimHay":
        moviesToShow = hotMovies;
        break;
      default:
        moviesToShow = nowShowing;
    }

    if (moviesToShow.length === 0) {
      return (
        <div className="flex items-center justify-center h-40">
          <p className="text-gray-500 text-lg">Không có phim nào trong danh mục này</p>
        </div>
      );
    }

    return moviesToShow.map((movie, idx) => (
      <Movie key={movie.maPhim} movie={movie} index={idx} />
    ));
  };

  // Lấy banner hiện tại
  const currentBannerData = banners[currentBanner];

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Banner Full Width */}
      <div className="relative w-full h-[540px] md:h-[640px] flex items-center justify-center overflow-hidden bg-white shadow-lg">
        {bannerLoading ? (
          <div className="flex items-center justify-center h-full w-full bg-gray-100 text-gray-700">Đang tải banner...</div>
        ) : bannerError ? (
          <div className="flex items-center justify-center h-full w-full bg-red-100 text-red-700">{bannerError}</div>
        ) : banners.length > 0 && (
          <>
            <img
              src={currentBannerData?.hinhAnh}
              alt={currentBannerData?.maBanner}
              className="absolute top-0 left-0 w-full h-full object-cover"
            />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/40 via-black/10 to-black/80"></div>

            {/* Nút điều hướng */}
            <button onClick={handlePrevBanner} className="absolute left-6 top-1/2 -translate-y-1/2 z-40 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full shadow-xl">
              <IoIosArrowBack className="text-3xl" />
            </button>
            <button onClick={handleNextBanner} className="absolute right-6 top-1/2 -translate-y-1/2 z-40 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full shadow-xl">
              <IoIosArrowForward className="text-3xl" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3 z-40">
              {banners.map((_, idx) => (
                <button
                  key={idx}
                  className={`w-4 h-4 rounded-full border-2 border-gray-300 ${idx === currentBanner ? "bg-yellow-400" : "bg-white/80"}`}
                  onClick={() => setCurrentBanner(idx)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Tab Navigation Section */}
      <div className="max-w-7xl mx-auto mt-10 px-4">
        {/* Tab Headers */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
            <button
              onClick={() => setActiveTab("sapChieu")}
              className={`px-8 py-4 font-semibold text-lg transition-all duration-300 ${
                activeTab === "sapChieu"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              PHIM SẮP CHIẾU
            </button>
            <button
              onClick={() => setActiveTab("dangChieu")}
              className={`px-8 py-4 font-semibold text-lg transition-all duration-300 ${
                activeTab === "dangChieu"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              PHIM ĐANG CHIẾU
            </button>
            <button
              onClick={() => setActiveTab("phimHay")}
              className={`px-8 py-4 font-semibold text-lg transition-all duration-300 ${
                activeTab === "phimHay"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              SUẤT CHIẾU ĐẶC BIỆT
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[500px]">
          {/* Tab Title */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-center">
              {activeTab === "dangChieu" && "Phim Đang Chiếu"}
              {activeTab === "sapChieu" && "Phim Sắp Chiếu"}
              {activeTab === "phimHay" && "Suất Chiếu Đặc Biệt"}
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-2"></div>
          </div>

          {/* Movies Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {renderMoviesForActiveTab()}
          </div>
        </div>

        {/* Movie Count Info */}
        <div className="mt-8 text-center text-gray-600">
          <p>
            Hiển thị{" "}
            <span className="font-semibold">
              {activeTab === "dangChieu" && nowShowing.length}
              {activeTab === "sapChieu" && comingSoon.length}
              {activeTab === "phimHay" && hotMovies.length}
            </span>{" "}
            phim
          </p>
        </div>
      </div>
    </div>
  );
}