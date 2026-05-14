import "./index.css";


function App() {
  const villas = [
    {
      name: "Ocean View Pool Villa",
      price: "฿8,900 / คืน",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
      detail: "พูลวิลล่าริมทะเล บรรยากาศส่วนตัว เหมาะกับครอบครัว",
    },
    {
      name: "Luxury Mountain Villa",
      price: "฿6,500 / คืน",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
      detail: "บ้านพักวิวภูเขา มีสระว่ายน้ำส่วนตัวและพื้นที่ปาร์ตี้",
    },
    {
      name: "Modern Private Villa",
      price: "฿7,200 / คืน",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      detail: "ดีไซน์โมเดิร์น กว้างขวาง ใกล้แหล่งท่องเที่ยว",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-700">VillaStay</h1>
        <div className="space-x-6 hidden md:block">
          <a href="#" className="hover:text-blue-600">หน้าแรก</a>
          <a href="#" className="hover:text-blue-600">พูลวิลล่า</a>
          <a href="#" className="hover:text-blue-600">โปรโมชั่น</a>
          <a href="#" className="hover:text-blue-600">ติดต่อ</a>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700">
          จองเลย
        </button>
      </nav>

      <section className="px-8 py-20 bg-gradient-to-r from-blue-900 to-cyan-700 text-white">
        <div className="max-w-5xl">
          <p className="mb-3 text-cyan-200">Pool Villa Booking Website</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            ค้นหาพูลวิลล่าในฝันของคุณ
          </h2>
          <center><p className="text-lg mb-8 max-w-3xl">
            รวมพูลวิลล่าสวย ๆ สำหรับพักผ่อน ปาร์ตี้ หรือทริปครอบครัว
            พร้อมระบบค้นหาและจองที่ใช้งานง่าย
          </p></center>

          <div className="bg-white p-4 rounded-2xl shadow-lg flex flex-col md:flex-row gap-4 max-w-4xl">
            <input
              className="flex-1 border rounded-xl px-4 py-3 text-slate-700"
              placeholder="ค้นหาสถานที่ เช่น พัทยา หัวหิน ภูเก็ต"
            />
            <input
              className="border rounded-xl px-4 py-3 text-slate-700"
              type="date"
            />
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700">
              ค้นหา
            </button>
          </div>
        </div>
      </section>

      <section className="px-8 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-3xl font-bold">พูลวิลล่าแนะนำ</h3>
            <p className="text-slate-500 mt-2">ที่พักยอดนิยมสำหรับวันหยุดของคุณ</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {villas.map((villa, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={villa.image}
                alt={villa.name}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2">{villa.name}</h4>
                <p className="text-slate-500 mb-4">{villa.detail}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-700">{villa.price}</span>
                  <button className="bg-slate-900 text-white px-4 py-2 rounded-full">
                    ดูรายละเอียด
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-slate-900 text-white text-center py-8">
        © 2026 VillaStay. All rights reserved. Mr.Surset Diloklap 
      </footer>
    </div>
  );
}

export default App;