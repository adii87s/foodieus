export default function CloudKitchenPage() {
  const menuSections = [
    {
      title: 'Maggi',
      items: [
        ['Corn and Cheese Maggi', '₹110'],
        ["Mom's Special Desi Maggi", '₹99'],
        ['Classic Butter Maggi', '₹99'],
        ['Chilli Garlic Maggi', '₹110'],
        ['Veggie Maggi', '₹110'],
        ['Peri Peri Maggi', '₹110'],
        ['Double Cheese Maggi', '₹130'],
        ['Creamy Garlic Maggi', '₹110'],
        ['White Sauce Maggi', '₹119'],
        ['Pink Sauce Maggi', '₹130'],
        ['Farmhouse Loaded Maggi', '₹135'],
        ['Butter Makhani Maggi', '₹110'],
        ['Chilli Cheese Corn Maggi', '₹110'],
        ['FoodieUs Special Maggi', '₹165'],
      ],
    },
    {
      title: 'Pasta',
      items: [
        ['Tangy Pasta', '₹169'],
        ['White Sauce Pasta', '₹179'],
        ['Red Sauce Pasta', '₹179'],
        ['Farmhouse Pasta', '₹209'],
        ['Farmhouse White Sauce Pasta', '₹209'],
        ['FoodieUs Special Pasta', '₹219'],
      ],
    },
    {
      title: 'Macaroni & Fries',
      items: [
        ['Indo Chinese Macaroni', '₹179'],
        ['Schezwan Macaroni', '₹189'],
        ['Hakka Macaroni', '₹179'],
        ['Chilli Garlic Macaroni', '₹189'],
        ['Classic Golden Fries', '₹99'],
        ['Peri Peri Fries', '₹109'],
        ['White Sauce Fries', '₹129'],
        ['Cheese Loaded Fries', '₹139'],
        ['Cheese Loaded Farmhouse Fries', '₹149'],
      ],
    },
    {
      title: 'Sandwiches',
      items: [
        ['Veg Grilled Sandwich', '₹129'],
        ['Cheese Corn Sandwich', '₹139'],
        ['Farmhouse Sandwich', '₹149'],
        ['Paneer Tikka Sandwich', '₹159'],
        ['Pizza Sandwich', '₹149'],
        ['White Sauce Sandwich', '₹149'],
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white overflow-hidden">
      {/* Hero */}
      <section className="relative px-6 md:px-16 py-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-500/10 blur-3xl rounded-full"></div>

        <div className="relative grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[6px] text-orange-400 font-semibold text-sm">
              FoodieUs • Varanasi
            </p>

            <h1 className="text-6xl md:text-8xl font-black leading-none mt-6">
              HOT &
              <span className="text-orange-500 block">CHEESY</span>
            </h1>

            <p className="text-gray-400 text-lg mt-8 leading-relaxed max-w-xl">
              Maggi, Pasta, Fries & Sandwiches made with love and delivered fresh.
              Open daily from 9 AM to 2 AM.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="https://zomato.onelink.me/xqzv/y3w7dujz"
                target="_blank"
                className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-2xl font-bold transition shadow-2xl"
              >
                Order on Zomato
              </a>

              <a
                href="https://www.instagram.com/foodie_us192?igsh=MXdjM2VscmttMTNneA=="
                target="_blank"
                className="border border-zinc-700 hover:border-orange-500 px-8 py-4 rounded-2xl font-bold transition"
              >
                Instagram
              </a>
            </div>

            <div className="flex gap-8 mt-12 text-center">
              <div>
                <h3 className="text-3xl font-black text-orange-500">100%</h3>
                <p className="text-gray-400">Veg</p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-orange-500">9AM</h3>
                <p className="text-gray-400">to 2AM</p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-orange-500">Fast</h3>
                <p className="text-gray-400">Delivery</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1516100882582-96c3a05fe590?q=80&w=1600&auto=format&fit=crop"
              alt="Food"
              className="rounded-[40px] h-[650px] object-cover w-full shadow-2xl border border-zinc-800"
            />

            <div className="absolute -bottom-6 -left-6 bg-[#181818] border border-zinc-700 p-6 rounded-3xl shadow-xl">
              <p className="text-gray-400 text-sm">Call & Order</p>
              <h3 className="text-2xl font-bold mt-2">+91 63074 98608</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="px-6 md:px-16 py-20">
        <div className="text-center mb-16">
          <p className="text-orange-400 uppercase tracking-[5px] text-sm">
            Full Menu
          </p>
          <h2 className="text-5xl md:text-6xl font-black mt-4">
            Made With Love ❤️
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {menuSections.map((section, index) => (
            <div
              key={index}
              className="bg-[#151515] border border-zinc-800 rounded-[32px] p-8 hover:border-orange-500 transition"
            >
              <h3 className="text-3xl font-black text-orange-500 mb-8">
                {section.title}
              </h3>

              <div className="space-y-5">
                {section.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between border-b border-zinc-800 pb-3"
                  >
                    <h4 className="text-lg font-medium text-gray-200">
                      {item[0]}
                    </h4>
                    <span className="text-orange-400 font-bold text-lg">
                      {item[1]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-16 pb-20">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-[40px] p-10 md:p-16 text-center shadow-2xl">
          <h2 className="text-5xl font-black text-white">
            Craving Something Cheesy?
          </h2>

          <p className="text-white/80 text-lg mt-6 max-w-2xl mx-auto">
            Order your favorite Maggi, Pasta & Fries now from FoodieUs.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mt-10">
            <a
              href="https://zomato.onelink.me/xqzv/y3w7dujz"
              target="_blank"
              className="bg-black text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
            >
              Order on Zomato
            </a>

            <a
              href="tel:+916307498608"
              className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
