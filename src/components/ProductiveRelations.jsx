import { motion } from 'framer-motion';

const parchmentTexture = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260' viewBox='0 0 260 260'%3E%3Crect width='260' height='260' fill='%23221712'/%3E%3Cg fill='%23f3d7a9' fill-opacity='0.05'%3E%3Cpath d='M0 0h3v3H0zm120 40h2v1h-2zM60 90h1v2h-1zM200 70h2v1h-2zM30 150h2v2h-2zM180 140h1v2h-1zM90 210h2v1H90zM150 190h2v1h-2z'/%3E%3C/g%3E%3C/svg%3E\")";
const fiberTexture = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='110' height='110' viewBox='0 0 110 110'%3E%3Cg fill='%23d6b485' fill-opacity='0.08'%3E%3Crect width='110' height='1' y='32'/%3E%3Crect width='110' height='1' y='74'/%3E%3Crect width='1' height='110' x='38'/%3E%3Crect width='1' height='110' x='72'/%3E%3C/g%3E%3C/svg%3E\")";

const ProductiveRelations = () => {
  return (
    <div
      className="relative min-h-screen overflow-hidden bg-[#23170f] py-24 text-amber-100"
      style={{ backgroundImage: parchmentTexture, backgroundSize: '240px 240px', backgroundBlendMode: 'multiply' }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#e4c89d]/12 mix-blend-soft-light"></div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(168,129,92,0.18),_transparent_68%)]"></div>
      
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="mb-8 text-4xl font-semibold tracking-wide text-amber-200 md:text-6xl">
            Biện chứng giữa Lực lượng sản xuất và Quan hệ sản xuất
          </h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mx-auto max-w-5xl bg-[#2b1f16]/90 backdrop-blur-sm border border-amber-900/40 rounded-2xl p-8"
            style={{ backgroundImage: fiberTexture, backgroundSize: '160px 160px', backgroundBlendMode: 'soft-light' }}
          >
            <div className="text-center mb-6">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-6xl mb-4"
              >
                🤔
              </motion.div>
            </div>
            <p className="text-xl leading-relaxed text-amber-100/90 mb-6 text-center">
              Sau khi chúng ta đã nhìn lại các giai đoạn lịch sử, các bạn có tự đặt câu hỏi:
            </p>
            <div className="bg-[#251a13]/70 rounded-xl p-6 mb-6">
              <p className="text-2xl font-bold text-amber-200 text-center mb-4">
                ❓ Tại sao lịch sử loài người lại không ngừng thay đổi?
              </p>
              <p className="text-lg text-amber-100/90 text-center">
                Tại sao chúng ta đi từ thời <span className="text-amber-300">săn bắt hái lượm</span> → 
                <span className="text-amber-300"> nông nghiệp</span> → 
                <span className="text-amber-300"> công nghiệp</span> → 
                <span className="text-amber-300"> thời đại 4.0</span>?
              </p>
            </div>
            <p className="text-lg text-amber-300/90 text-center">
              Bây giờ thông qua <span className="font-bold text-amber-200">một khía cạnh của học thuyết hình thái kinh tế xã hội</span>, 
              chúng ta sẽ có một lăng kính khác cho vấn đề này.
            </p>
            <div className="mt-6 text-center">
              <p className="text-xl font-bold text-amber-200">
                🚗 Hình ảnh: <span className="text-amber-300">Chiếc xe với con đường và luật lệ</span>
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Main Content - Car and Road Metaphor */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left Column - Lực lượng sản xuất (The Car) */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-[#2d2018]/95 border border-amber-900/40 rounded-3xl p-8 shadow-2xl"
                 style={{ backgroundImage: fiberTexture, backgroundSize: '160px 160px', backgroundBlendMode: 'soft-light' }}>
              
              {/* Car Icon with Animation */}
              <div className="text-center mb-8">
                <motion.div
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="text-8xl mb-4"
                >
                  🚗
                </motion.div>
                <h3 className="text-3xl font-bold text-amber-200 mb-4">
                  LỰC LƯỢNG SẢN XUẤT (LLSX)
                </h3>
                <p className="text-lg text-amber-100/90 italic mb-4">
                  "Chiếc xe - Sức mạnh và tốc độ của xã hội"
                </p>
                <div className="bg-[#1f1409]/60 rounded-xl p-4 mb-4">
                  <p className="text-amber-200 font-semibold mb-2">💡 Khái niệm:</p>
                  <p className="text-sm text-amber-100/90 leading-relaxed">
                    Biểu thị mối quan hệ giữa con người với tự nhiên trong quá trình sản xuất, 
                    biểu hiện năng lực chinh phục tự nhiên của con người.
                  </p>
                  <p className="text-sm text-amber-300/80 mt-2 italic">
                    → LLSX = toàn bộ từ động cơ, công nghệ, người lái... 
                    Cho biết chúng ta mạnh đến đâu, đi nhanh đến đâu.
                  </p>
                </div>
              </div>

              {/* Car Components */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-[#251a13]/85 border border-amber-700/30 rounded-2xl p-6"
                >
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-4">👨‍💼</span>
                    <h4 className="text-xl font-bold text-amber-300">Người lao động</h4>
                  </div>
                  <p className="text-amber-100/90 mb-3">
                    <strong>Trái tim và khối óc của chiếc xe</strong>
                  </p>
                  <ul className="text-sm text-amber-100/80 space-y-2">
                    <li>🔹 Không có người lái, xe không thể chạy</li>
                    <li>🔹 Người lái giỏi (có trí tuệ, kỹ năng) sẽ làm chiếc xe phát huy tối đa sức mạnh</li>
                    <li>🔹 Trình độ văn hóa, kinh nghiệm sản xuất</li>
                    <li>🔹 Kỹ năng nghề nghiệp, sức khỏe thể chất</li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-[#251a13]/85 border border-amber-700/30 rounded-2xl p-6"
                >
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-4">⚙️</span>
                    <h4 className="text-xl font-bold text-amber-300">Tư liệu lao động</h4>
                  </div>
                  <p className="text-amber-100/90 mb-3">
                    <strong>Bản thân chiếc xe và các bộ phận cấu thành</strong>
                  </p>
                  <ul className="text-sm text-amber-100/80 space-y-2">
                    <li>🔧 Động cơ, hộp số, bánh xe</li>
                    <li>🔧 Hệ thống phanh, vô lăng</li>
                    <li>🔧 Máy tính điều khiển</li>
                    <li>🔧 Các thiết bị công nghệ hiện đại</li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-[#251a13]/85 border border-amber-700/30 rounded-2xl p-6"
                >
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-4">⛽</span>
                    <h4 className="text-xl font-bold text-amber-300">Đối tượng lao động</h4>
                  </div>
                  <p className="text-amber-100/90 mb-3">
                    <strong>Cái mà con người tác động vào để tạo ra sản phẩm/dịch vụ</strong>
                  </p>
                  <ul className="text-sm text-amber-100/80 space-y-2">
                    <li>⛽ Xăng/dầu cho xe chạy</li>
                    <li>📦 Hàng hóa được vận chuyển</li>
                    <li>👥 Hành khách được chở đi</li>
                    <li>🏭 Than, dầu, điện, nguyên liệu thô</li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Quan hệ sản xuất (The Road System) */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-[#2a1f16]/95 border border-amber-900/40 rounded-3xl p-8 shadow-2xl"
                 style={{ backgroundImage: fiberTexture, backgroundSize: '160px 160px', backgroundBlendMode: 'soft-light' }}>
              
              {/* Road Icon with Animation */}
              <div className="text-center mb-8">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-8xl mb-4"
                >
                  🛣️
                </motion.div>
                <h3 className="text-3xl font-bold text-amber-200 mb-4">
                  QUAN HỆ SẢN XUẤT (QHSX)
                </h3>
                <p className="text-lg text-amber-100/90 italic mb-4">
                  "Con đường và luật lệ - Khung khổ hoạt động"
                </p>
                <div className="bg-[#1f1409]/60 rounded-xl p-4 mb-4">
                  <p className="text-amber-200 font-semibold mb-2">💡 3 câu hỏi cốt lõi:</p>
                  <div className="space-y-2 text-sm text-amber-100/90">
                    <p>🔸 <span className="font-semibold text-amber-300">Ai sở hữu chiếc xe?</span> (Quan hệ sở hữu)</p>
                    <p>🔸 <span className="font-semibold text-amber-300">Ai tổ chức, điều hành giao thông?</span> (Quan hệ quản lý)</p>
                    <p>🔸 <span className="font-semibold text-amber-300">Lợi ích được chia cho ai?</span> (Quan hệ phân phối)</p>
                  </div>
                </div>
              </div>

              {/* Road System Components */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-[#241911]/85 border border-amber-700/30 rounded-2xl p-6"
                >
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-4">🏠</span>
                    <h4 className="text-xl font-bold text-amber-300">Quan hệ sở hữu</h4>
                  </div>
                  <p className="text-amber-100/90 mb-3">
                    <strong>Ai sở hữu chiếc xe? - Đây là luật quan trọng nhất!</strong>
                  </p>
                  <ul className="text-sm text-amber-100/80 space-y-2">
                    <li>🚗 Xe của bạn? (Sở hữu tư nhân)</li>
                    <li>🏢 Xe công ty? (Sở hữu tập thể)</li>
                    <li>🚌 Xe công cộng? (Sở hữu toàn dân)</li>
                    <li>💼 Quyết định cách sử dụng tài sản sản xuất</li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-[#241911]/85 border border-amber-700/30 rounded-2xl p-6"
                >
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-4">🚦</span>
                    <h4 className="text-xl font-bold text-amber-300">Quan hệ quản lý</h4>
                  </div>
                  <p className="text-amber-100/90 mb-3">
                    <strong>Ai tổ chức, điều hành giao thông?</strong>
                  </p>
                  <ul className="text-sm text-amber-100/80 space-y-2">
                    <li>👮‍♂️ Cảnh sát giao thông</li>
                    <li>🚦 Đèn tín hiệu, biển báo</li>
                    <li>📱 Hệ thống GPS, ứng dụng</li>
                    <li>🏛️ Các cơ quan quản lý nhà nước</li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-[#241911]/85 border border-amber-700/30 rounded-2xl p-6"
                >
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-4">💰</span>
                    <h4 className="text-xl font-bold text-amber-300">Quan hệ phân phối</h4>
                  </div>
                  <p className="text-amber-100/90 mb-3">
                    <strong>Lợi ích từ chuyến đi được chia cho ai?</strong>
                  </p>
                  <ul className="text-sm text-amber-100/80 space-y-2">
                    <li>💰 Chủ xe nhận lợi nhuận</li>
                    <li>💵 Tài xế nhận lương</li>
                    <li>🎯 Hành khách đến được nơi mình muốn</li>
                    <li>🏛️ Nhà nước thu thuế, phí</li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dialectical Relationship Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <h3 className="text-4xl font-bold text-center text-amber-200 mb-12">
            Mối quan hệ biện chứng
          </h3>

          {/* First Relationship: LLSX determines QHSX */}
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="bg-[#2b1f16]/90 border border-amber-900/40 rounded-3xl p-8 mb-8"
              style={{ backgroundImage: fiberTexture, backgroundSize: '160px 160px', backgroundBlendMode: 'soft-light' }}
            >
              <div className="text-center mb-8">
                <h4 className="text-2xl font-bold text-amber-300 mb-4">
                  1️⃣ Lực lượng sản xuất quyết định Quan hệ sản xuất
                </h4>
                
                {/* Visual comparison */}
                <div className="bg-[#1f1409]/60 rounded-xl p-6 mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    <div className="text-center">
                      <motion.div
                        animate={{ x: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-5xl mb-2"
                      >
                        🐎
                      </motion.div>
                      <p className="text-sm text-amber-300">Xe ngựa (LLSX cũ)</p>
                      <p className="text-xs text-amber-100/70">Đường làng (QHSX cũ) ✅</p>
                    </div>
                    <div className="text-center">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="text-5xl mb-2"
                      >
                        🏎️
                      </motion.div>
                      <p className="text-sm text-amber-300">Siêu xe (LLSX mới)</p>
                      <p className="text-xs text-red-300">Đường làng (QHSX cũ) ❌</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#251a13]/70 rounded-xl p-6 mb-6">
                  <p className="text-lg text-amber-200 font-bold mb-3">
                    🚗💨 Tưởng tượng: Siêu xe 500km/h vs Đường làng 20km/h
                  </p>
                  <p className="text-amber-100/90 leading-relaxed">
                    Bạn phát minh ra một chiếc siêu xe có thể chạy 500km/h (LLSX phát triển). 
                    Nhưng bạn lại bắt nó phải chạy trên con đường làng chỉ cho phép đi 20km/h (QHSX cũ kỹ, lạc hậu). 
                    <span className="font-bold text-amber-300"> Chuyện gì sẽ xảy ra?</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-[#251a13]/85 rounded-2xl p-6">
                  <h5 className="text-xl font-bold text-amber-300 mb-4">Ví dụ lịch sử:</h5>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">🔨</span>
                      <div>
                        <p className="font-semibold text-amber-200">Cái cày sắt</p>
                        <p className="text-sm text-amber-100/80">Tạo của cải dư thừa → Quan hệ địa chủ - nông nô</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">⚙️</span>
                      <div>
                        <p className="font-semibold text-amber-200">Máy hơi nước</p>
                        <p className="text-sm text-amber-100/80">Khai sinh công nghiệp → Quan hệ tư sản - vô sản</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#251a13]/85 rounded-2xl p-6">
                  <h5 className="text-xl font-bold text-amber-300 mb-4">Kết quả:</h5>
                  <div className="space-y-3">
                    <p className="text-amber-100/90 leading-relaxed">
                      Chiếc siêu xe sẽ không thể phát huy hết sức mạnh. Nó sẽ đòi hỏi:
                    </p>
                    <ul className="text-sm text-amber-100/80 space-y-2 ml-4">
                      <li>🛣️ Một con đường mới: <span className="font-bold text-amber-200">đường cao tốc!</span></li>
                      <li>📋 Những luật lệ mới, biển báo mới</li>
                      <li>🏛️ Hệ thống quản lý mới</li>
                      <li>⚡ Cơ sở hạ tầng hiện đại</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Second Relationship: QHSX affects LLSX back */}
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#2b1f16]/90 border border-amber-900/40 rounded-3xl p-8"
              style={{ backgroundImage: fiberTexture, backgroundSize: '160px 160px', backgroundBlendMode: 'soft-light' }}
            >
              <div className="text-center mb-8">
                <h4 className="text-2xl font-bold text-amber-300 mb-4">
                  2️⃣ Quan hệ sản xuất tác động ngược lại
                </h4>
                <p className="text-lg text-amber-100/90 mb-6">
                  "Con đường" QHSX cũng có "quyền lực" của riêng nó
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Positive Effect */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-green-900/30 border border-green-600/40 rounded-2xl p-6"
                >
                  <div className="text-center mb-4">
                    <div className="text-5xl mb-3">🏎️💨</div>
                    <motion.div
                      animate={{ x: [0, 30, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-3xl text-green-400"
                    >
                      ↗️
                    </motion.div>
                    <h5 className="text-xl font-bold text-green-300 mt-2">THÚC ĐẨY</h5>
                  </div>
                  <p className="text-green-200 text-center">
                    Hệ thống đường cao tốc hiện đại, luật lệ rõ ràng, quản lý thông minh 
                    → Siêu xe phát huy tối đa tốc độ và sức mạnh
                  </p>
                </motion.div>

                {/* Negative Effect */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-red-900/30 border border-red-600/40 rounded-2xl p-6"
                >
                  <div className="text-center mb-4">
                    <div className="text-5xl mb-3">🚗🚧</div>
                    <motion.div
                      animate={{ x: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-3xl text-red-400"
                    >
                      ↘️
                    </motion.div>
                    <h5 className="text-xl font-bold text-red-300 mt-2">KÌM HÃM</h5>
                  </div>
                  <p className="text-red-200 text-center">
                    Đường sá ổ gà, luật lệ chồng chéo, quản lý yếu kém 
                    → Dù xe có xịn đến đâu cũng bị kìm hãm, thậm chí phá hỏng
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* The Law and Revolution Cycle */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-[#2b1f16]/90 border border-amber-900/40 rounded-3xl p-8"
            style={{ backgroundImage: fiberTexture, backgroundSize: '160px 160px', backgroundBlendMode: 'soft-light' }}
          >
            <h4 className="text-2xl font-bold text-center text-amber-300 mb-8">
              Quy luật: QHSX phù hợp với trình độ phát triển của LLSX
            </h4>

            {/* Cycle Diagram */}
            <div className="flex flex-wrap justify-center items-center gap-6 mb-8">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                className="bg-green-900/40 border border-green-600/50 rounded-xl p-4 text-center"
              >
                <div className="text-3xl mb-2">✅</div>
                <p className="text-green-300 font-semibold">Phù hợp</p>
              </motion.div>

              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-3xl text-amber-400"
              >
                →
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="bg-blue-900/40 border border-blue-600/50 rounded-xl p-4 text-center"
              >
                <div className="text-3xl mb-2">📈</div>
                <p className="text-blue-300 font-semibold">Xe phát triển</p>
              </motion.div>

              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                className="text-3xl text-amber-400"
              >
                →
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="bg-orange-900/40 border border-orange-600/50 rounded-xl p-4 text-center"
              >
                <div className="text-3xl mb-2">⚡</div>
                <p className="text-orange-300 font-semibold">Mâu thuẫn</p>
              </motion.div>

              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                className="text-3xl text-amber-400"
              >
                →
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                className="bg-red-900/40 border border-red-600/50 rounded-xl p-4 text-center"
              >
                <div className="text-3xl mb-2">🚧</div>
                <p className="text-red-300 font-semibold">Không phù hợp</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.9 }}
                className="text-3xl text-amber-400"
              >
                ↓
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 2 }}
                className="bg-purple-900/40 border border-purple-600/50 rounded-xl p-4 text-center"
              >
                <div className="text-3xl mb-2">🔄</div>
                <p className="text-purple-300 font-semibold">Cách mạng</p>
              </motion.div>
            </div>

            <div className="bg-[#251a13]/85 rounded-2xl p-6 text-center">
              <p className="text-lg text-amber-100/90 leading-relaxed mb-4">
                Mâu thuẫn giữa "xe" và "đường" là tất yếu. Khi "xe" đã quá hiện đại mà "đường" thì quá cũ, 
                mâu thuẫn lên đến đỉnh điểm. 
              </p>
              <div className="bg-[#1f1409]/60 rounded-lg p-4 mb-4">
                <p className="text-amber-200 font-bold">🤔 Lúc này, xã hội cần làm gì?</p>
              </div>
              <p className="text-lg text-amber-100/90 leading-relaxed">
                Cần một sự thay đổi mang tính <span className="font-bold text-amber-200"> cách mạng</span> 
                để xây dựng một "hệ thống giao thông" mới. Trong xã hội có giai cấp, cuộc cách mạng này chính là 
                <span className="font-bold text-amber-300"> cách mạng xã hội</span>, do giai cấp đại diện cho LLSX mới 
                tiến hành để xóa bỏ QHSX cũ, thiết lập một QHSX mới tiến bộ hơn.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Practical Application Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-20"
        >
          <h3 className="text-4xl font-bold text-center text-amber-200 mb-8">
            Áp dụng vào thực tiễn Việt Nam
          </h3>
          <p className="text-xl text-center text-amber-100/90 mb-12">
            Sau khi hiểu được mối quan hệ biện chứng giữa LLSX và QHSX, 
            <span className="font-bold text-amber-300"> áp dụng vào thực tiễn sẽ giúp xã hội phát triển</span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Upgrade LLSX */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-[#2b1f16]/90 border border-amber-900/40 rounded-3xl p-8"
              style={{ backgroundImage: fiberTexture, backgroundSize: '160px 160px', backgroundBlendMode: 'soft-light' }}
            >
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="text-6xl mb-4"
                >
                  🚗
                </motion.div>
                <h4 className="text-2xl font-bold text-amber-300">
                  Nâng cấp "Chiếc xe" LLSX
                </h4>
              </div>

              <div className="space-y-4">
                <div className="bg-[#251a13]/85 rounded-xl p-4">
                  <div className="flex items-center mb-2">
                    <span className="text-2xl mr-3">👨‍🎓</span>
                    <h5 className="font-bold text-amber-200">Đầu tư vào "người lái"</h5>
                  </div>
                  <p className="text-sm text-amber-100/80">
                    Phát triển giáo dục, nâng cao chất lượng nguồn nhân lực
                  </p>
                </div>

                <div className="bg-[#251a13]/85 rounded-xl p-4">
                  <div className="flex items-center mb-2">
                    <span className="text-2xl mr-3">🤖</span>
                    <h5 className="font-bold text-amber-200">Đầu tư vào "động cơ"</h5>
                  </div>
                  <p className="text-sm text-amber-100/80">
                    Đẩy mạnh cách mạng công nghiệp 4.0, ứng dụng khoa học công nghệ
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Build suitable QHSX */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-[#2b1f16]/90 border border-amber-900/40 rounded-3xl p-8"
              style={{ backgroundImage: fiberTexture, backgroundSize: '160px 160px', backgroundBlendMode: 'soft-light' }}
            >
              <div className="text-center mb-6">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="text-6xl mb-4"
                >
                  🛣️
                </motion.div>
                <h4 className="text-2xl font-bold text-amber-300">
                  Xây dựng "Con đường" QHSX phù hợp
                </h4>
              </div>

                <div className="bg-[#251a13]/85 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">🇻🇳</span>
                    <h5 className="font-bold text-amber-200">Kinh tế thị trường định hướng XHCN</h5>
                  </div>
                  <p className="text-amber-100/90 leading-relaxed mb-4">
                    Đây chính là việc chúng ta đang hoàn thiện thể chế. Chúng ta liên tục điều chỉnh các "luật chơi" 
                    về sở hữu, quản lý và phân phối để mở đường, tạo động lực cho "chiếc xe" kinh tế 
                    phát triển nhanh và bền vững.
                  </p>
                
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="bg-[#1f1409]/70 rounded-lg p-3 text-center">
                    <div className="text-2xl mb-1">🏢</div>
                    <p className="text-xs text-amber-300">Đa dạng hóa sở hữu</p>
                  </div>
                  <div className="bg-[#1f1409]/70 rounded-lg p-3 text-center">
                    <div className="text-2xl mb-1">🏛️</div>
                    <p className="text-xs text-amber-300">Vai trò nhà nước</p>
                  </div>
                  <div className="bg-[#1f1409]/70 rounded-lg p-3 text-center">
                    <div className="text-2xl mb-1">🌱</div>
                    <p className="text-xs text-amber-300">Phát triển bền vững</p>
                  </div>
                  <div className="bg-[#1f1409]/70 rounded-lg p-3 text-center">
                    <div className="text-2xl mb-1">⚖️</div>
                    <p className="text-xs text-amber-300">Công bằng xã hội</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Conclusion */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <div
            className="mx-auto max-w-4xl bg-[#291e16]/85 border border-amber-900/35 rounded-3xl p-8 shadow-2xl"
            style={{ backgroundImage: fiberTexture, backgroundSize: '180px 180px', backgroundBlendMode: 'soft-light' }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl mb-6"
            >
              🚗🛣️
            </motion.div>
            <h4 className="text-2xl font-bold text-amber-200 mb-6">
              Kết luận
            </h4>
            <p className="text-lg leading-relaxed text-amber-100/90">
              Hiểu được mối quan hệ biện chứng giữa "chiếc xe" LLSX và "con đường" QHSX giúp chúng ta 
              nhận thức rõ hơn về quy luật phát triển xã hội, từ đó có những chính sách phù hợp để 
              <span className="font-bold text-amber-200"> thúc đẩy sự phát triển bền vững</span> của đất nước.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductiveRelations;