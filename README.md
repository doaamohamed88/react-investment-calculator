# 💹 React Investment Calculator

A simple yet powerful **React application** that calculates the growth of an investment over time.  
Users can enter their investment details and instantly see a year-by-year breakdown.

🔗 **Live Demo:** [react-investment-calculator-pi.vercel.app](https://react-investment-calculator-pi.vercel.app)

---

## 🚀 Features
- Input fields for:
  - **Initial Investment**
  - **Annual Investment**
  - **Expected Return (%)**
  - **Duration (Years)**
- Dynamic calculation of:
  - Yearly investment value
  - Interest earned per year
  - Total accumulated interest
  - Total invested capital
- Clean, modular React components (`UserInput`, `Result`, `InvestmentScreen`)
- Calculation logic extracted into a **utility file** for maintainability
- Responsive design

---

## 🛠️ Tech Stack
- [React](https://react.dev/) (with Hooks: `useState`)
- [Vercel](https://vercel.com/) for deployment
- JavaScript (ES6+)
- HTML5 / CSS3

---

## 📦 Installation

Clone the repo and install dependencies:

```bash
git clone https://github.com/your-username/react-investment-calculator.git
cd react-investment-calculator
npm install
```

📂 Project Structure
src/
 ├─ components/
 │   ├─ InvestmentScreen.jsx
 │   ├─ UserInput.jsx
 │   └─ Result.jsx
 ├─ util/
 │   └─ investment.js
 ├─ App.jsx
 └─ index.js
