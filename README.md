# Saurav Kumar — Developer Portfolio

Personal portfolio website of **Saurav Kumar**, a B.Tech **Artificial Intelligence & Machine Learning** undergraduate at **Netaji Subhash Engineering College, Kolkata** (2023 – Present). Built with a Ferrari-inspired editorial design system featuring a scroll-driven background frame sequence, dark/light theme switching, interactive project filtering, a printable resume page, and a direct contact form.

**Live Site:** [https://sauravkr-72.github.io/](https://sauravkr-72.github.io/)

---

## Features

- **Scroll-Driven Background Sequence:** Smooth `requestAnimationFrame` canvas rendering 105 PNG frames (`scroll-frames/`) synchronized with page scroll, with `prefers-reduced-motion` support.
- **Dark & Light Themes:** Persistent theme toggle (`localStorage`) with a dark editorial default and a frosted-glass light mode that keeps both text and the animated background clearly visible.
- **Interactive UI & Animations:** Scroll-reveal intersection observer, top scroll progress bar, hero role typing effect, card pointer spotlight glow, and category-filtered project cards.
- **Printable Resume View:** Dedicated [resume.html](resume.html) page accessible directly from the hero section.
- **Direct Contact Form:** Submits visitor messages directly to `developersaurav9900@gmail.com` via FormSubmit (`fetch`), with inline status feedback, honeypot spam protection, and an automatic `mailto:` fallback when opened locally (`file://`) or offline.
- **One-Click Copy & Toasts:** Copy email, phone number, and coding profile handles to clipboard with toast notifications.

---

## Technical Skills

- **Languages:** C, Java, HTML, CSS, JavaScript, SQL
- **Frontend:** HTML, CSS, Bootstrap, Responsive Design
- **UX / UI Design:** User-Centered Design, Wireframing, User Flows *(Learning)*
- **Backend:** Node.js *(Learning)*, Express.js *(Learning)*
- **Databases:** MySQL, MongoDB *(Learning)*
- **Tools & Platforms:** Git, GitHub, VS Code

---

## Featured Projects

1. **Student Management System** *(Completed — Java, MySQL, OOP, CRUD)*  
   Desktop/console application to manage student records with full CRUD operations and database connectivity.
2. **JobSync – Job Search & Recruitment Platform** *(In Progress — Figma, HTML, CSS, JavaScript, Bootstrap)*  
   User-friendly job search and application tracking platform focused on clean user flows, wireframes, and responsive UI.
3. **Online Quiz Application** *(Completed — HTML, CSS, JavaScript, Responsive UI)*  
   Interactive multiple-choice quiz app with timer functionality, score calculation, and dynamic result generation.

---

## Education

- **Netaji Subhash Engineering College, Kolkata** — B.Tech in Artificial Intelligence & Machine Learning *(2023 – Present · CGPA: 7.1 / 10)*
- **DAV Public School, Hazaribagh** — Class XII (CBSE) *(2020 – 2022 · 73.2%)*
- **Vivekananda Central School, Hazaribagh** — Class X (CBSE) *(2018 – 2020 · 82.4%)*

---

## Coding Profiles

- **GitHub:** [@SauravKr-72](https://github.com/SauravKr-72)
- **LeetCode:** [@saurav_verma](https://leetcode.com/u/saurav_verma/)
- **HackerRank:** [@sauravkr9900](https://www.hackerrank.com/profile/sauravkr9900)
- **CodeChef:** [@young_story_55](https://www.codechef.com/users/young_story_55)

---

## Project Structure

```text
.
├── index.html          # Main portfolio page
├── resume.html         # Printable resume view
├── styles.css          # Editorial stylesheet, dark/light themes & responsive rules
├── script.js           # Theme toggle, filters, scroll-frame canvas, contact form
├── profile-photo.png   # Hero profile card portrait
├── scroll-frames/      # 105-frame PNG sequence for scroll-driven background
└── README.md           # Project documentation
```

---

## Running Locally

To test all features (including direct contact form submission over HTTP), serve the folder with any local static server rather than opening `index.html` via `file://`:

```powershell
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then open `http://localhost:8000` in your browser.

---

## Contact

- **Email:** developersaurav9900@gmail.com
- **LinkedIn:** [linkedin.com/in/developersaurav9900](https://www.linkedin.com/in/developersaurav9900)
- **Location:** Kolkata, India
