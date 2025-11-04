// Workshop 6.1: Reusable Card Component
// ไฟล์: ProductCard.tsx

import React from 'react';

// สร้าง Props type ตามโจทย์
type ProductCardProps = {
  imageUrl: string;
  title: string;
  description: string;
  price: number;
  onAddToCart: () => void;
};

// สร้าง Button component ภายในไฟล์นี้เลย (หรือจะแยกไฟล์ก็ได้)
// ใช้ Tailwind CSS + variant
type ButtonProps = {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
};

const Button: React.FC<ButtonProps> = ({ onClick, children, variant = 'primary' }) => {
  // กำหนดสไตล์ตาม variant
  const baseStyle = "px-4 py-2 rounded-lg font-semibold transition-colors";
  const primaryStyle = "bg-blue-600 text-white hover:bg-blue-700";
  const secondaryStyle = "bg-gray-200 text-gray-800 hover:bg-gray-300";

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variant === 'primary' ? primaryStyle : secondaryStyle}`}
    >
      {children}
    </button>
  );
};


// สร้าง Component หลัก
const ProductCard: React.FC<ProductCardProps> = ({ imageUrl, title, description, price, onAddToCart }) => {
  return (
    // Card: มีเงา, ขอบมน (rounded corners)
    // Responsive: ใช้ Flexbox/Grid ที่ Component แม่
    // โจทย์: md:w-80 หรือ md:w-96 (ในที่นี้เลือก w-80)
    // ใช้ flex-col เพื่อให้เนื้อหาเรียงแนวตั้ง และ h-full เพื่อให้ความสูงเท่ากันเมื่อใช้ Grid
    <div className="flex flex-col h-full max-w-sm mx-auto md:w-80 border border-gray-200 rounded-lg shadow-md overflow-hidden bg-white">
      
      {/* รูปภาพ: สัดส่วนคงที่ */}
      <div className="aspect-w-16 aspect-h-9 w-full overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title} 
          className="object-cover w-full h-full" 
        />
      </div>

      {/* เนื้อหา: ใช้ padding และ flex-grow เพื่อดันปุ่มไปล่างสุด */}
      <div className="flex flex-col flex-grow p-5">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600 mt-2 flex-grow">{description}</p>
        
        <div className="flex justify-between items-center mt-4">
          <span className="text-2xl font-bold text-gray-900">${price.toFixed(2)}</span>
          {/* ปุ่ม "Add to Cart" */}
          <Button onClick={onAddToCart} variant="primary">
            Add To Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
