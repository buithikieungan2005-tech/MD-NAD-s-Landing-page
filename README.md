# MD-NAD-s-Landing-page
dùng AI v0.dev by Vercel để tạo tạo landing page theo yêu cầu
Link sản phẩm: https://v0-landing-page-design-red-psi.vercel.app/
# Hướng dẫn: 
Bước 1: Truy cập v0.dev, và tạo tài khoản
Bước 2: copy đoạn promt ở dưới và paste vào khung chat, chọn loại AI và Enter
# Promt để tạo
Act as an elite UI/UX Developer and React/Framer-Motion expert. Build a luxurious, high-end Landing Page for "NAD NEXUS" (Academy) & "MD NAD" (Studio Booking).

[VIBE & LUXURY AESTHETICS]
- Style: "Cyber-Traditional" & "Oriental Luxury" (Sang trọng, huyền bí).
- Background: Deep Dark Purple (#0A0214).
- Accents: Elegant Chrome Gold (#D4AF37). Use thin 1px borders, soft glowing shadows (not harsh neon), and high-end glassmorphism (heavy backdrop-blur, low background opacity).
- Typography: High-contrast White for body text. Use an elegant Serif font (like 'Playfair Display' or 'Cinzel') for headings to give a Master/Tông sư feel.
- Language: UI text MUST be in Vietnamese, keeping only industry keywords (Portfolio, All, Manipulation, TVC/MV, Key Visual, Poster, DI, Pre-light, On-set, Post-production).

[CUSTOM CURSOR: 45-DEGREE IMMORTAL SWORD]
- Replace the default cursor with a custom React component of a golden "Chinese Immortal Sword" (Kiếm Tiên).
- CRITICAL: The sword SVG/element MUST be rotated at a 45-degree angle (pointing top-left like a natural cursor).
- Add a subtle trailing effect of golden particles when it moves.

[SECTION 1: THE DUAL TOGGLE HEADER]
- Sticky glassmorphism header. Center toggle: [Dạy học - NAD NEXUS] | [Book Job - MD NAD].
- Right side: "Liên hệ" button.

[SECTION 2: INTRODUCTION]
- Minimalist introductory text in Vietnamese with a glowing golden compass needle pointing down.

[SECTION 3: THE INFINITE PORTFOLIO MARQUEE]
- Horizontal Filter Bar: [Tất cả] [Key Visual] [TVC/MV] [Manipulation] [Poster].
- 3 Horizontal Rows of images moving in opposite directions (Marquee).
- Hover: Image scales up 1.05 and moves UP (-15px). Below the image, cleanly aligned text appears: "Chức vụ: DI Supervisor | Brand: Tiger | Dự án: Khai Xuân".

[SECTION 4: SEQUENTIAL DI WORKFLOW (CONSTELLATION)]
- Concept: A highly interactive, sequential constellation/skill tree.
- The Main Flow: Render 3 Main Nodes in a strict order: [1. Tiền kỳ: Pre-light] -> [2. Thực chiến: On-set] -> [3. Hậu kỳ: Post-production].
- Flow Animation: Connect them with an SVG line. Use Framer Motion to animate a golden energy pulse flowing strictly from Node 1 to Node 2, then to Node 3.
- Interaction (Hover/Click): When a user interacts with a Main Node, expand a glassmorphism detailed panel.
- Inner Sequential Flow: Inside the detail panel, the sub-tasks must also appear in sequential order connected by a mini vertical flowline:
  - Node 1 Details: Giải mã Brief & Layout -> Setup hệ thống & Naming -> Zero-Risk Backup.
  - Node 2 Details: Kiểm soát ánh sáng/Focus -> Lên Draft Comp tốc độ cao -> Backup đa tầng.
  - Node 3 Details: Masking chuyên sâu -> Color Correction -> Khớp màu hệ Node.
  - Animate these inner sub-tasks cascading one after another (staggerChildren).

[SECTION 5: ELITE ALUMNI]
- Title: "Học viên xuất sắc".
- Card-based layout with gold vector borders.

[SECTION 6: THE LUXURY DUAL PORTAL (FOOTER)]
- Title: "Điểm Hội Tụ". Split section.
- Left: "Dành cho Brand" -> Button: [Book Job MD NAD].
- Right: "Dành cho Học viên" -> Button: [Thiết kế lộ trình học].
- Hover effect on panels: Reveal elegant oriental vector patterns in the background.
- Include sleek contact links for [Zalo] and [Facebook].
