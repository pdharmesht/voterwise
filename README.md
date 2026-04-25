# 🗳️ VoterWise 2026: Elite AI-Powered Election Assistant

**VoterWise 2026** is a premium, interactive GovTech AI assistant engineered for **Challenge 2** of PromptWars. It transforms the complex Indian election process into an easy-to-follow, dynamic, and accessible digital experience.

## ✨ Elite Features (Exceeds "Good-to-Have" Requirements)
- **🤖 Smart AI Chatbot:** A highly interactive, floating conversational UI that answers queries about voting, EVMs, VVPATs, and debunks fake news in real-time by reading from the central JSON configuration.
- **🌍 Full Site Multi-Language Support:** Integrated with Google Translate API, users can instantly switch the *entire application* (including the dynamic chatbot and all interactive nodes) into regional languages like Hindi, Marathi, Gujarati, Bengali, Telugu, and more!
- **Dynamic Timeline Engine:** Driven by `data.json`. Includes WB Phase 2 (April 29) and Result Day (May 04).
- **Interactive Voter Roadmap:** A visual 6-step progressive node UI, guiding users from registration to voting.
- **Voter Readiness Calculator:** A dynamic, conic-gradient animated quiz computing a Readiness Score (0-100%).
- **Smart Jargon Buster:** Hover-over tooltips dynamically injected for terms like "EVM", "VVPAT", and "MCC".
- **Fake News Shield:** A verification module cross-checking common myths against ECI realities.
- **Polling Day Logistics Planner:** Lets users plan their transportation and timing, giving them the option to generate a `.ics` calendar file.
- **Mock EVM & VVPAT Simulator:** An interactive UI to beat booth stage fright, simulating voting and a 7-second VVPAT slip animation.
- **Accessibility Engine:** WCAG AAA compliant High-Contrast toggle and a dynamic "Simplified Language" text-swapper.

## 🛠️ Technical Architecture

- **State Management via JSON:** The complete application state (Timelines, Jargon, Myths, Roadmap Steps) is completely decoupled from the codebase and located in `data.json`, achieving the **"auto-updates using JSON data"** requirement.
- **Modern UI/UX:** Built using vanilla HTML5, modern CSS3 variables (`--color-primary`, etc.), and Flexbox/Grid for a National Voters' Service Portal (NVSP) inspired aesthetic.
- **Lightweight & Fast:** The entire bundle, including styles, data, and logic, is meticulously kept well under the 10 MB limit and is fully responsive across mobile and desktop.

## 💡 How it Auto-Updates

The JS logic uses the `Fetch API` to asynchronously load `data.json` during app initialization (`DOMContentLoaded`).
Because dates, myths, and jargons are purely data-driven, an admin **only needs to edit the `data.json` file** to update election phases or add new fact-checks. No changes to the HTML or JavaScript are required!

## 🚀 How to Build This (Prompt Engineering)

If you are a learner looking to generate this exact web application using an AI assistant (like ChatGPT, Claude, or Gemini), you can use the following comprehensive prompt:

> **The Ultimate VoterWise AI Prompt:**
> *"Act as an expert frontend GovTech engineer. Create a fully responsive, premium single-page web app named 'VoterWise 2026', an AI-powered election assistant. The tech stack MUST be Vanilla HTML, CSS (using modern variables, Flexbox/Grid, NO Tailwind), and JavaScript. 
> 
> **Architecture & State:**
> 1. Separate the project into `index.html`, `style.css`, `script.js`, and `data.json`.
> 2. All content (state timelines, election phases, 6-step voter roadmap, jargon definitions, and fake news myths) MUST be fetched asynchronously from `data.json`.
> 
> **Core Features to Implement:**
> 1. **Timeline Engine:** Dropdown to select a state and display its polling schedule from the JSON.
> 2. **Voter Roadmap:** A visual step-by-step progress UI. Provide 'Next' and 'Back' buttons.
> 3. **Readiness Calculator:** A dynamic quiz asking 5 questions. Display the score using an animated conic-gradient circular progress bar.
> 4. **Jargon Buster:** Add CSS tooltips showing definitions for terms like EVM, VVPAT, and MCC on hover, pulled from JSON.
> 5. **Fake News Shield:** A dropdown of common myths that reveals the reality check when selected.
> 6. **Mock EVM/VVPAT Simulator:** Create an interactive machine where clicking a candidate turns on a red LED, plays a beep, and triggers a VVPAT slip animation for exactly 7 seconds.
> 7. **Polling Day Planner:** Let users select time and transport, and generate a downloadable `.ics` calendar file.
> 8. **Accessibility:** Include a High-Contrast mode toggle in the header.
> 
> **Advanced AI & Localization Features:**
> 1. **AI Chatbot:** Add a floating chat widget to the bottom right. Write JS logic to parse user input and respond to keywords (evm, vvpat, hack, register, date) by referencing the `data.json` strings.
> 2. **Multi-Language Support:** Integrate the Google Translate API widget. Add a custom language selector in the header (English, Hindi, Marathi, Gujarati, etc.) that triggers the translation of the ENTIRE site, including dynamic content and chatbot responses, by setting the `googtrans` cookie and reloading.
> 
> Ensure the design is highly premium, using a deep blue and saffron accent color palette inspired by the Election Commission of India. Add smooth transitions and hover effects to all interactive elements."*

### Important: How to Run it locally

Because the architecture implements a true `fetch('data.json')` methodology, modern browsers will block the request if you just double click the HTML file due to Strict CORS policies on the `file:///` protocol.

**You must serve the files via a local web server.**
If you have Python installed, you can simply run:
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your web browser. 
(If you are using VSCode, the "Live Server" extension handles this automatically.)

---
*Developed as the ultimate submission for PromptWars Virtual 2026 Challenge 2 by the elite developer AI.*