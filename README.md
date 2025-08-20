# 🧑‍💻 Mradul Dixit

A responsive, modern developer portfolio built with **React**, **Next.js**, and **Tailwind CSS**. The portfolio includes smooth scrolling, theme toggling, carousel and reusable UI components.

---

## 🚀 Tech Stack

- **Next.js 15**
- **React 19**
- **Tailwind CSS**
- **Heroicons**
- **Ref-based smooth scrolling**
- **Context API for theme switching (light/dark)**

---

📌 Key Features
💡 Dual Theme (Light/Dark)

📱 Responsive Layout

⚡ Smooth Scroll Navigation

💼 Projects, Skills, Experience, and About sections

---

## 📁 Folder Structure

`

- ├── components
  │ ├── Footer.js # Footer with contactRef scroll
  │ ├── Header.js # Navigation and section scroll
  │ ├── Layout.js # Wraps pages with header & footer
  │ ├── Badge.js # Call it ProjectCard & SkillsCard
  │ ├── ExperienceCard.js  
  │ ├── SkillsCard.js # call badge here
  │ ├── MobileSideBar.js # uses for mobile only
  │ ├── ProjectCard.js # call badge here & also use carousel
  │ └── Loader.js # Optional loader or spinner
  │
- ├── context
  │ └── ThemeContext.js # Handles dark/light theme toggle
  │
- ├── pages
  │ └── index.js # Homepage with useRef-based sections
  │
- ├── public
  │ ├── images/ # Static image assets
  │ └── / # Resume
  │
- └── styles
  └── globals.css # Tailwind base and global styles
  `

---

🛠 Run Instructions

- npm install
- npm run dev
