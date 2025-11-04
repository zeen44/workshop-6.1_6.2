# JavaScript & React Workshops

นี่คือโค้ดสำหรับ Workshop ที่ได้รับมอบหมาย โดยแบ่งออกเป็น 3 ส่วน:
1.  **Workshops 3.1 - 3.5 (JavaScript พื้นฐาน)** (ไฟล์ `main.js`)
2.  **Workshops 5.1 - 5.2 (React + JavaScript)** (ไฟล์ `Counter.js`, `UserForm.js`)
3.  **Workshops 6.1 - 6.2 (React + TypeScript + Tailwind CSS)** (ไฟล์ `ProductCard.tsx`, `Navbar.tsx`)

---

## 🚀 วิธีการรันโค้ด (ส่วนที่ 3: React + TypeScript + Tailwind)

โค้ดสำหรับ Workshop 6.1 และ 6.2 อยู่ในไฟล์ `.tsx` และต้องใช้ในโปรเจกต์ React ที่ตั้งค่า TypeScript และ Tailwind CSS ไว้แล้ว

### Workshop 6.1: Reusable Card Component (ไฟล์ `ProductCard.tsx`)

* **Component:** `ProductCard`
* **การทำงาน:**
    * สร้าง Component `ProductCard` ที่รับ Props ตามที่กำหนด (`imageUrl`, `title`, `description`, `price`, `onAddToCart`)
    * ใช้ TypeScript ในการกำหนด `type` ของ Props
    * ใช้ Tailwind CSS ในการจัดสไตล์:
        * มีเงา (shadow) และขอบมน (rounded corners)
        * จัดสัดส่วนรูปภาพให้คงที่ (aspect ratio)
        * ปุ่ม "Add To Cart" สร้างจาก Component `Button` ที่ใช้ `variant` (primary)
        * Responsive: ใช้ `md:w-80` และออกแบบให้รองรับการวางใน Flexbox หรือ Grid
        * จัดการให้เนื้อหามีความสูงเท่ากัน (ใช้ `flex-col` และ `h-full`)

### Workshop 6.2: Navigation Bar แบบ Responsive (ไฟล์ `Navbar.tsx`)

* **Component:** `Navbar`
* **การทำงาน:**
    * สร้าง Component `Navbar.tsx` ที่ใช้ Tailwind CSS
    * **จอใหญ่ (md ขึ้นไป):** แสดง Logo (MySite) ทางซ้าย และ Links (Home, About, Services, Contact) ทางขวาแนวนอน
    * **จอเล็ก (ต่ำกว่า md):**
        * แสดง Logo ทางซ้าย และปุ่ม "Hamburger Menu" ทางขวา
        * Links ทั้งหมดจะถูกซ่อนไว้
    * **การโต้ตอบ:**
        * ใช้ `useState` (ตัวแปร `isOpen`) เพื่อจัดการการแสดงผลเมนูมือถือ
        * เมื่อคลิกปุ่ม "Hamburger Menu" (ไอคอน `Bars3Icon`), `isOpen` จะเป็น `true` และแสดงเมนูแบบ Dropdown ลงมา
        * เมื่อเมนูเปิดอยู่ ปุ่มจะเปลี่ยนเป็นไอคอน "X" (ไอคอน `XMarkIcon`)
        * เมนู Dropdown ใช้ `Transition` (CSS `transition-all`) เพื่อให้แสดงผลแบบเลื่อนลงมาอย่างนุ่มนวล
    * **สไตล์:** Links ใน Navbar เปลี่ยนสีเมื่อ Hover

---

## 🚀 วิธีการรันโค้ด (ส่วนที่ 1 & 2)

(ส่วนนี้คัดลอกมาจาก README.md เวอร์ชันก่อนหน้า)

### JavaScript พื้นฐาน (Workshop 3.1 - 3.5)

โค้ดอยู่ในไฟล์ `main.js` รันได้ผ่าน `node main.js` หรือผ่าน Console ใน Browser

* **3.1 `getGrade(score)`:** ตัดเกรดด้วย `if`
* **3.2 `calculatePrice(...)`:** คำนวณราคาสินค้า (บวกค่าส่ง/ลดพิเศษ)
* **3.3 `displayStudentInfo()`, `showStudentCount()`:** แสดงข้อมูลนักศึกษาด้วย `forEach`
* **3.4 `calculateTotal()`:** คำนวณผลรวมราคาสินค้าหลังหักส่วนลด
* **3.5 `filterPassedStudents(passScore)`:** คัดกรองนักเรียนที่สอบผ่าน

### React + JavaScript (Workshop 5.1 - 5.2)

ไฟล์เหล่านี้ (`Counter.js`, `UserForm.js`) ต้องรันในโปรเจกต์ React

* **5.1 `Counter`:** Component นับเลข (เพิ่ม/ลด/รีเซ็ต) ด้วย `useState`
* **5.2 `UserForm`:** Component ฟอร์ม (ชื่อ/อีเมล) ที่แสดงผล Real-time
