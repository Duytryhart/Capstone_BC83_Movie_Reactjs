import { useState,useEffect } from "react";
import { IoIosArrowBack,IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
export default function HomePage() {
    const [banners, setBanners] = useState([]);
    const [bannerMovies, setBannerMovies] = useState([]); // Thông tin chi tiết phim từ banner
    const [bannerLoading, setBannerLoading] = useState(true);
    const [bannerError, setBannerError] = useState(null);
    const [currentBanner, setCurrentBanner] = useState(0);
  
  const movies = [
    {
      id: 1,
      title: "The Fantastic Four: First Steps",
      vietnameseTitle: "Bộ Tứ Siêu Đẳng: Bước Đi Đầu Tiên",
      rating: "9.6",
      ageRating: "T13",
      format: "2D, IMAX",
      releaseDate: "25.07.2025",
      image: "bg-gradient-to-br from-blue-500 to-purple-600",
    },
    {
      id: 2,
      title: "Mang Mẹ Đi Bỏ",
      vietnameseTitle: "Take Mom to Throw Away",
      rating: "8.5",
      ageRating: "K",
      format: "2D",
      releaseDate: "01.08.2025",
      image: "bg-gradient-to-br from-pink-500 to-red-500",
    },
    {
      id: 3,
      title: "Detective Conan: One-eyed Flashback",
      vietnameseTitle: "Thám Tử Lừng Danh Conan: Dư Ảnh Của Độc Nhãn",
      rating: "9.6",
      ageRating: "K",
      format: "2D",
      releaseDate: "25.07.2025",
      image: "bg-gradient-to-br from-green-500 to-blue-500",
    },
    {
      id: 4,
      title: "Toàn Trí Độc Giả",
      vietnameseTitle: "Omniscient Reader",
      rating: "7.0",
      ageRating: "T16",
      format: "2D",
      releaseDate: "31.07.2025",
      image: "bg-gradient-to-br from-yellow-500 to-orange-500",
    },
  ];
   useEffect(() => {
    setBannerLoading(true);
    setTimeout(() => {
      try {
        const mockData = [
          {
            maBanner: 1,
            tenPhim: "Avengers: Endgame",
            hinhAnh: "https://image.tmdb.org/t/p/original/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
            danhGia: 9.0,
            moTa: "Siêu anh hùng đối đầu Thanos để cứu lấy vũ trụ."
          },
          {
            maBanner: 2,
            tenPhim: "Spider-Man: No Way Home",
            hinhAnh: "https://image.tmdb.org/t/p/original/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
            danhGia: 8.5,
            moTa: "Peter Parker gặp sự cố đa vũ trụ đầy kịch tính."
          },
          {
            maBanner: 3,
            tenPhim: "Doctor Strange: Multiverse of Madness",
            hinhAnh: "https://image.tmdb.org/t/p/original/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
            danhGia: 7.8,
            moTa: "Bác sĩ Strange bước vào thế giới đa chiều nguy hiểm."
          }
        ];
        setBanners(mockData);
        setBannerLoading(false);
      } catch (err) {
        setBannerError("Lỗi tải banner!");
        setBannerLoading(false);
      }
    }, 1000); // Giả lập API chậm 1 giây
  }, []);
   const currentBannerData = banners[currentBanner];
     const handlePrev = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };
  const handleNext = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

   return (
    <section className="relative transition-colors duration-300 bg-white">
      {/* Hero Carousel */}
         <div className="relative w-full h-[540px] md:h-[640px] flex items-center justify-center overflow-hidden bg-white shadow-lg">
      {bannerLoading ? (
        <div className="flex items-center justify-center h-full w-full bg-gray-100 text-gray-700 text-base">
          Đang tải banner...
        </div>
      ) : bannerError ? (
        <div className="flex items-center justify-center h-full w-full bg-red-100 text-red-700 text-base">
          {bannerError}
        </div>
      ) : banners.length > 0 ? (
        <>
          {/* Hình banner */}
          <img
            src={currentBannerData?.hinhAnh}
            alt={currentBannerData?.tenPhim}
            className="absolute top-0 left-0 w-full h-full object-cover select-none transition-all duration-700 ease-in-out"
            style={{
              zIndex: 1,
              objectPosition: "center",
              transition: "opacity 0.7s cubic-bezier(0.4,0,0.2,1)"
            }}
          />

          {/* Overlay gradient */}
          <div
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            style={{
              zIndex: 2,
              background:
                "linear-gradient(to bottom, rgba(30,30,30,0.35) 0%, rgba(30,30,30,0.15) 40%, rgba(0,0,0,0.7) 100%)"
            }}
          />

          {/* Nội dung banner */}
          <div className="absolute bottom-10 left-10 z-40 text-white max-w-lg">
            <h2 className="text-3xl font-bold">{currentBannerData?.tenPhim}</h2>
            <p className="mt-2 text-sm text-gray-200">{currentBannerData?.moTa}</p>
            <p className="mt-2 text-yellow-400">Đánh giá: {currentBannerData?.danhGia}/10</p>
          </div>

          {/* Nút chuyển banner */}
          <button
            className="absolute left-6 top-1/2 -translate-y-1/2 z-40 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full shadow-xl backdrop-blur-lg scale-110 transition-all duration-200 border border-white/10"
            onClick={handlePrev}
            aria-label="Previous banner"
            style={{ zIndex: 50 }}
          >
            <IoIosArrowBack className="text-3xl" />
          </button>
          <button
            className="absolute right-6 top-1/2 -translate-y-1/2 z-40 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full shadow-xl backdrop-blur-lg scale-110 transition-all duration-200 border border-white/10"
            onClick={handleNext}
            aria-label="Next banner"
            style={{ zIndex: 50 }}
          >
            <IoIosArrowForward className="text-3xl" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3 z-40">
            {banners.map((_, idx) => (
              <button
                key={idx}
                className={`w-4 h-4 rounded-full border-2 border-gray-300 transition-all duration-200 ${
                  idx === currentBanner
                    ? "bg-yellow-400 scale-125 shadow-lg"
                    : "bg-white/80 scale-100"
                }`}
                onClick={() => setCurrentBanner(idx)}
                aria-label={`Chọn banner ${idx + 1}`}
                style={{ transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)" }}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        {/* Main Banner */}
        <div className="absolute inset-0 transition-colors duration-300 bg-gradient-to-r from-gray-50 via-blue-50 to-gray-50">
          <div className="absolute inset-0 transition-colors duration-300 bg-white bg-opacity-90"></div>
          <div className="relative z-10 h-full flex items-center">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Content */}
                <div className="text-gray-900">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4">
                    MANG MẸ ĐI BỎ
                  </h1>
                  <h2 className="text-2xl md:text-4xl font-semibold mb-6 text-red-600">
                    Take Mom to Throw Away
                  </h2>
                  <p className="text-lg mb-6 text-gray-700">
                    Sẽ thế nào khi yêu thương là gánh nặng?
                  </p>
                  <div className="flex flex-wrap gap-4 mb-6">
                    <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      2D, IMAX
                    </span>
                    <span className="bg-gray-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      K
                    </span>
                    <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      8.5 ★
                    </span>
                  </div>
                  <div className="text-sm mb-6 text-gray-600">
                    <p>DỰ KIẾN KHỞI CHIẾU: 01.08.2025</p>
                    <p>ĐỊNH DẠNG: 2D, IMAX VỚI PHỤ ĐỀ VÀ LỒNG TIẾNG</p>
                    <p className="mt-2">
                      Diễn viên: TUẦN TRẦN, HỒNG ĐÀO, JUNG IL-WOO
                    </p>
                    <p>
                      Đạo diễn: Mo Hong-Jin | Nhà sản xuất: Phan Gia Nhật Linh
                    </p>
                  </div>
                  <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
                    Mua Vé Ngay
                  </button>
                </div>

                {/* Movie Poster */}
                <div className="hidden md:block">
                  <div className="relative">
                    <div className="w-64 h-96 bg-gradient-to-br from-pink-400 to-purple-500 rounded-lg shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                      <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg"></div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="text-lg font-bold">VIỆT - HÀN</h3>
                        <p className="text-sm">MANG MẸ ĐI BỎ</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        <div className="w-3 h-3 bg-red-600 rounded-full"></div>
        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
      </div>

      {/* Booking Steps */}
      <div className="py-6 transition-colors duration-300 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex flex-wrap items-center space-x-4 mb-4 md:mb-0">
              <div className="flex items-center space-x-2">
                <span className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </span>
                <span className="text-gray-900">
                  Chọn Phim
                </span>
                <svg
                  className="w-4 h-4 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
              <div className="flex items-center space-x-2">
                <span className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </span>
                <span className="text-gray-900">
                  Chọn Rạp
                </span>
                <svg
                  className="w-4 h-4 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
              <div className="flex items-center space-x-2">
                <span className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </span>
                <span className="text-gray-900">
                  Chọn Ngày
                </span>
                <svg
                  className="w-4 h-4 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
              <div className="flex items-center space-x-2">
                <span className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">
                  4
                </span>
                <span className="text-gray-900">
                  Chọn Suất
                </span>
              </div>
            </div>
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200">
              Mua vé nhanh
            </button>
          </div>
        </div>
      </div>
       <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h2 className="text-3xl font-bold mb-4 md:mb-0 text-gray-900">
            PHIM
          </h2>

          {/* Tabs */}
          <div className="flex space-x-1 rounded-lg p-1 bg-gray-200">
            <button className="px-4 py-2 bg-red-600 text-white rounded-md font-medium">
              Đang chiếu
            </button>
            <button className="px-4 py-2 rounded-md text-gray-600 hover:text-gray-900">
              Sắp chiếu
            </button>
            <button className="px-4 py-2 rounded-md text-gray-600 hover:text-gray-900">
              Phim IMAX
            </button>
          </div>
        </div>

        {/* Location Filter */}
        <div className="flex items-center space-x-2 mb-6">
          <svg
            className="w-5 h-5 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="text-gray-600">
            Toàn quốc
          </span>
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="rounded-lg overflow-hidden hover:transform hover:scale-105 transition-transform duration-200 bg-gray-50 border border-gray-200"
            >
              {/* Movie Poster */}
              <div className={`h-64 ${movie.image} relative`}>
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <span className="bg-yellow-500 text-white px-2 py-1 rounded text-xs font-bold">
                    {movie.rating} ★
                  </span>
                  <span className="bg-gray-600 text-white px-2 py-1 rounded text-xs font-bold">
                    {movie.ageRating}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm font-medium">
                    {movie.format}
                  </p>
                </div>
              </div>

              {/* Movie Info */}
              <div className="p-4">
                <h3 className="font-semibold mb-2 line-clamp-2 text-gray-900">
                  {movie.title}
                </h3>
                <p className="text-sm mb-3 text-gray-600">
                  {movie.vietnameseTitle}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">
                    {movie.releaseDate}
                  </span>
                  <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors duration-200">
                    Mua vé
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="px-6 py-3 rounded-lg font-medium transition-colors duration-200 bg-gray-200 hover:bg-gray-300 text-gray-900">
            Xem thêm phim
          </button>
        </div>
      </div>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Mobile App Preview */}
          <div className="relative">
            {/* Phone Frame */}
            <div className="relative mx-auto w-64 h-96 bg-gray-800 rounded-3xl p-2 shadow-2xl">
              <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                {/* App Screen */}
                <div className="h-full flex flex-col">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-red-500 to-red-600 p-4">
                    <h3 className="text-white font-bold text-lg">Tài Khoản</h3>
                  </div>

                  {/* G-Star Mobile Card */}
                  <div className="p-4 bg-white rounded-xl shadow-md w-full max-w-sm mx-auto">
                    {/* Tiêu đề */}
                    <div className="text-center mb-4">
                      <h4 className="text-lg font-semibold text-gray-900">
                        Đăng Ký Thành Viên Galaxy Cinema
                      </h4>
                      <p className="text-sm text-gray-600">Nhận Ngay Ưu Đãi!</p>
                    </div>

                    {/* Ưu điểm */}
                    <div className="space-y-3 mb-6">
                      {/* Tích điểm */}
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 bg-red-500 rounded-full flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                        <span className="text-sm text-gray-800">Tích điểm</span>
                      </div>

                      {/* Đổi quà */}
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 bg-red-600 rounded-full flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                            <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                          </svg>
                        </div>
                        <span className="text-sm text-gray-800">Đổi quà</span>
                      </div>

                      {/* Ưu đãi */}
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 bg-yellow-500 rounded-full flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                        <span className="text-sm text-gray-800">
                          Ưu đãi đặc biệt
                        </span>
                      </div>
                    </div>

                    {/* Nút hành động */}
                    <div className="space-y-2">
                      <button className="w-full bg-red-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors">
                        Đăng Ký
                      </button>
                      <button className="w-full bg-gray-100 text-gray-800 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">
                        Đăng Nhập
                      </button>
                    </div>

                    {/* Hotline */}
                    <div className="mt-4 text-center">
                      <p className="text-xs text-gray-500">
                        HOTLINE hỗ trợ: <strong>19002224</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="text-gray-900">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Đặt Vé Online - Không Lo Trễ Nải
            </h2>
            <p className="text-lg mb-8 leading-relaxed text-gray-600">
              Ghét đông đúc ồn ào? Lười xếp hàng mua vé? Hãy quên đi cách mua vé
              giấy truyền thống tốn thời gian hay xếp hàng lấy vé online phiền
              toái.
            </p>

            {/* QR Code */}
            <div className="mb-8">
              <div className="bg-white p-4 rounded-lg inline-block">
                <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <img
                      src="https://www.galaxycine.vn/_next/static/media/glx-qr-code-1.218ae7da.svg"
                      alt="QR Code"
                      className="w-24 h-24 mb-2 rounded-lg object-contain"
                    />
                    <p className="text-gray-600 text-xs">QR Code</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Download Buttons */}
            <div className="flex flex-row space-x-4 mt-6">
              <a
                href="https://apps.apple.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://www.galaxycine.vn/_next/static/media/icon-ios-app-store.65ed00df.svg"
                  alt="App Store"
                  className="w-36 h-auto"
                />
              </a>

              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://www.galaxycine.vn/_next/static/media/icon-google-app-store.f4c38402.svg"
                  alt="Google Play"
                  className="w-39 h-auto"
                />
              </a>
            </div>

            <div className="mt-6">
              <p className="text-sm text-gray-600">
                Tải ứng dụng Galaxy Cinema để đặt vé nhanh hơn, tiện lợi hơn!
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Trang chủ thông tin */}
      <div class="max-w-4xl mx-auto px-4 py-8 text-justify leading-relaxed text-gray-800">
        <h2 class="text-2xl font-bold mb-4 border-l-4 border-red-600 pl-3 text-red-700 uppercase">
          Trang Chủ
        </h2>

        <p>
          <span class="font-bold text-red-600">Galaxy Cinema</span> là một trong
          những công ty tư nhân đầu tiên về điện ảnh được thành lập từ năm 2003,
          đã khẳng định thương hiệu là 1 trong 10 địa điểm vui chơi giải trí
          được yêu thích nhất. Ngoài hệ thống rạp chiếu phim hiện đại, thu hút
          hàng triệu lượt người đến xem,{" "}
          <span class="font-bold text-red-600">Galaxy Cinema</span> còn hấp dẫn
          khán giả bởi không khí thân thiện cùng như chất lượng dịch vụ hàng
          đầu.
        </p>

        <p class="mt-4">
          Đến website <span class="italic">galaxycine.vn</span>, khách hàng sẽ
          dễ dàng tham khảo các <strong>phim hay nhất, phim mới nhất</strong>{" "}
          đang chiếu hoặc sắp chiếu luôn được cập nhật thường xuyên.{" "}
          <span class="font-semibold">Lịch chiếu</span> tại tất cả hệ thống rạp
          chiếu của <span class="font-bold text-red-600">Galaxy Cinema</span>{" "}
          cũng được cập nhật đầy đủ hằng ngày hàng giờ trên{" "}
          <span class="italic">trang chủ</span>.
        </p>

        <p class="mt-4">
          Giờ đây đặt vé tại{" "}
          <span class="font-bold text-red-600">Galaxy Cinema</span> càng thêm dễ
          dàng chỉ với vài thao tác vô cùng đơn giản. Để mua vé, hãy vào tab Mua
          vé. Quý khách có thể chọn Mua vé theo phim, theo rạp, hoặc theo ngày.
          Sau đó, hoàn thành mua vé theo các bước hướng dẫn. Chỉ trong vài phút,
          quý khách sẽ nhận được tin nhắn và email phản hồi{" "}
          <strong>Đặt vé thành công của Galaxy Cinema</strong>. Quý khách có thể
          dùng tin nhắn lấy vé tại quầy vé của{" "}
          <span class="font-bold text-red-600">Galaxy Cinema</span> hoặc quét mã
          QR để mở bước vào rạp mà không cần tốn thêm bất kỳ công đoạn nào nữa.
        </p>

        <p class="mt-4">
          Nếu bạn đã chọn được <strong>phim hay</strong> để xem, hãy đặt vé cực
          nhanh bằng tab <strong>Mua Vé Nhanh</strong> ngay từ{" "}
          <span class="italic">Trang Chủ</span>. Chỉ cần một phút, tin nhắn và
          email phản hồi của{" "}
          <span class="font-bold text-red-600">Galaxy Cinema</span> sẽ gửi ngay
          vào điện thoại của bạn.
        </p>

        <p class="mt-4">
          Nếu chưa quyết định sẽ xem <strong>phim mới nào</strong>, hãy tham
          khảo thông tin các phim hay trong mục <strong>Phim Đang Chiếu</strong>{" "}
          cũng như <strong>Phim Sắp Chiếu</strong> tại rạp chiếu phim bằng cách
          vào mục <strong>Bình Luận Phim ở Góc Điện Ảnh</strong> để đọc những
          bài bình luận chân thật nhất, tham khảo và cân nhắc. Sau đó, chỉ việc
          đặt vé bằng box <strong>Mua Vé Nhanh</strong> ngay ở đầu trang để được
          suất chiếu và chỗ ngồi vừa ý nhất.
        </p>

        <p class="mt-4">
          <span class="font-bold text-red-600">Galaxy Cinema</span> luôn có
          những chương trình <strong>khuyến mãi, ưu đãi</strong> tặng vé vô cùng
          hấp dẫn như <strong>giảm giá vé</strong>, tặng vé xem phim miễn phí,
          tặng Combo, tặng quà phim… dành cho các khách hàng.
        </p>

        <p class="mt-4">
          Trang web <span class="italic">galaxycine.vn</span> còn có mục{" "}
          <strong>Góc Điện Ảnh</strong> – nơi lưu trữ dữ liệu về điện ảnh và đạo
          diễn, những bài viết chuyên sâu về điện ảnh, hỗ trợ người yêu phim dễ
          dàng hơn trong việc chọn phim và bổ sung thêm kiến thức về điện ảnh
          cho bản thân. Ngoài ra, vào mỗi tháng,{" "}
          <span class="font-bold text-red-600">Galaxy Cinema</span> cũng giới
          thiệu các{" "}
          <strong>phim sắp chiếu hot nhất trong mục Phim Hay Tháng</strong>.
        </p>

        <p class="mt-4">
          Hiện nay, <span class="font-bold text-red-600">Galaxy Cinema</span>{" "}
          đang ngày càng phát triển hơn nữa các chương trình đặc sắc, các khuyến
          mãi hấp dẫn, đem đến cho khán giả những bộ phim bom tấn của thế giới
          và Việt Nam nhanh chóng và sớm nhất.
        </p>
      </div>
    </section>
  );
}