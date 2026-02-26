# Smart Expense Tracker

Smart Expense Tracker is a modern, responsive app built with React and Context API to manage your expenses efficiently. It allows adding, editing, and deleting expenses, filtering them by category and notes, and visualizing spending with a pie chart.  

## Features

- Add, edit, and delete expenses  
- Global filtering by category and search text  
- Inline category filter in the expense list  
- Summary cards for total spending and total entries  
- Pie chart showing each expense as a separate slice with unique colors  
- Data is persisted in localStorage  
- Responsive design with light and dark mode support  

## Installation

1. Clone the repository:  
git clone https://github.com/yourusername/smart-expense-tracker.git

2. Navigate into the project folder:  
cd smart-expense-tracker

3. Install dependencies: 
npm install

4. Start the development server: 
npm start


5. Open http://localhost:3000 in your browser  

## Project Structure
src/
Components/
ExpenseForm.jsx
ExpenseList.jsx
ExpenseChart.jsx
SummaryCards.jsx
FilterBar.jsx
EditModal.jsx
Context/
ExpenseContext.jsx
App.jsx
index.jsx


## How It Works

- Expense data is managed with Context API and persisted in localStorage  
- Global filters apply to summary cards, chart, and list  
- Inline filter in the expense list allows quick local filtering  
- Pie chart displays each expense separately, with a unique color per expense slice  

## Tech Stack

- React  
- Context API  
- Recharts for pie chart  
- Tailwind CSS for styling  

## Available Scripts

- `npm start` - Run app in development mode  
- `npm run build` - Build app for production  
- `npm test` - Run tests  

