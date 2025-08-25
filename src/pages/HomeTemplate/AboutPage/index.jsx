
import { motion } from 'framer-motion';
export default function AboutPage() {
 return (
    <div className="w-full">
      {/* Banner */}
      <div
        className="w-full h-[300px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url('https://www.galaxycine.vn/media/2023/10/10/banner-galaxy_1696912659682.jpg')`,
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
          Giới Thiệu Về Chúng Tôi
        </h1>
      </div>

      {/* Giới thiệu ngắn */}
      <div className="max-w-6xl mx-auto py-12 px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-6"
        >
          Về Galaxy Cinema
        </motion.h2>
        <p className="text-center text-gray-700 max-w-3xl mx-auto">
          Galaxy Cinema là hệ thống rạp chiếu phim hiện đại, mang đến trải nghiệm điện ảnh đỉnh cao với công nghệ âm thanh, hình ảnh hàng đầu. Chúng tôi luôn đặt khách hàng làm trung tâm, không ngừng đổi mới và phát triển.
        </p>
      </div>

      {/* Sứ mệnh và Tầm nhìn */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-4">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-6 bg-white rounded-2xl shadow-lg"
          >
            <h3 className="text-2xl font-semibold mb-4 text-orange-500">Sứ mệnh</h3>
            <p className="text-gray-600">
              Mang đến những bộ phim chất lượng cao, dịch vụ tận tâm và trải nghiệm giải trí tuyệt vời nhất cho khán giả Việt Nam.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-6 bg-white rounded-2xl shadow-lg"
          >
            <h3 className="text-2xl font-semibold mb-4 text-orange-500">Tầm nhìn</h3>
            <p className="text-gray-600">
              Trở thành hệ thống rạp chiếu phim hàng đầu Việt Nam và vươn tầm khu vực châu Á trong tương lai.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Timeline */}
      <div className="max-w-6xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Mốc Phát Triển</h2>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {[
            { year: "2005", text: "Thành lập Galaxy Cinema" },
            { year: "2010", text: "Mở rộng 10 rạp trên toàn quốc" },
            { year: "2020", text: "Đạt 50 triệu lượt khách hàng" },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-orange-500 text-white rounded-full text-xl font-bold">
                {item.year}
              </div>
              <p className="mt-4 text-gray-700 text-center">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}