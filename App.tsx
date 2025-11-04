// ใน App.tsx หรือไฟล์ Page อื่นๆ
import ProductCard from './ProductCard'; // หรือ './components/ProductCard'

function App() {
  const handleAddToCart = (productName: string) => {
    alert(`Added ${productName} to cart!`);
  };

  const products = [
    // ... (ข้อมูลสินค้าของคุณ) ...
     {
      id: 1,
      title: "สินค้าตัวอย่าง 1",
      desc: "รายละเอียดสินค้าสั้นๆ...",
      price: 29.99,
      img: "https://via.placeholder.com/300"
    },
    // ...
  ];

  return (
    <div className="bg-gray-100 p-8">
      <h2 className="text-3xl font-bold text-center mb-8">รายการสินค้าของเรา</h2>
      
      {/* ใช้ Grid ในการจัดเรียง Card และให้มัน Responsive */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
           <ProductCard
             key={p.id}
             title={p.title}
             description={p.desc}
             price={p.price}
             imageUrl={p.img}
             onAddToCart={() => handleAddToCart(p.title)}
           />
        ))}
      </div>
    </div>
  );
}
