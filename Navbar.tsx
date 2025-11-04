// Workshop 6.2: Responsive Navigation Bar
// ไฟล์: Navbar.tsx

import React, { useState } from 'react';
// (ถ้าใช้ Next.js ให้ import Link from 'next/link' แทน <a>)

// (Optional) ไอคอนสำหรับ Hamburger และ Close
// ถ้าไม่ได้ติดตั้ง React-Icons ให้ใช้ตัวอักษร "☰" และ "X" ธรรมดาแทน
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';

const Navbar: React.FC = () => {
  // State สำหรับจัดการการเปิด/ปิดเมนูมือถือ
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#" },
    { name: "Services", href: "#" },
    { name: "Contact", href: "#" },
  ];

  return (
    <nav className="bg-white shadow-md w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* ส่วน Logo (ซ้าย) */}
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-blue-600">
              MySite
            </a>
          </div>

          {/* ส่วน Links (ขวา) - สำหรับจอใหญ่ (md ขึ้นไป) */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* ส่วน Hamburger Menu (ขวา) - สำหรับจอเล็ก (ต่ำกว่า md) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 focus:outline-none"
            >
              {/* ใช้ State สลับไอคอน */}
              {isOpen ? (
                <XMarkIcon className="h-6 w-6" /> // ไอคอน X (ปิด)
              ) : (
                <Bars3Icon className="h-6 w-6" /> // ไอคอน Hamburger (เปิด)
              )}
            </button>
          </div>

        </div>
      </div>

      {/* ส่วน Dropdown Menu (แสดง/ซ่อน ตาม State isOpen) */}
      {/* ใช้ Transition ตามโจทย์ */}
      <div 
        className={`md:hidden ${isOpen ? 'block' : 'hidden'} transition-all duration-300 ease-in-out`}
        // ถ้าไม่ใช้ transition-all ให้ใช้:
        // transform ${isOpen ? 'scaleY-100' : 'scaleY-0'} origin-top transition-transform duration-300
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
