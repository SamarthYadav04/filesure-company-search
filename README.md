# FileSure – Company Search Platform

**Find the right company. Know who you're dealing with.**

FileSure is a company discovery and search platform designed to help users search and explore company records through a simple, responsive interface.

It allows users to search companies by name, previous name, or Corporate Identification Number (CIN), with filtering options to make company discovery easier.

## Live Demo

🌐 **Website:** https://filesure-company-search-beige.vercel.app/

💻 **GitHub Repository:** https://github.com/SamarthYadav04/filesure-company-search

## Features

- **Smart Company Search:** Search company records by company name, previous name, or CIN.
- **Fuzzy Search:** Find relevant company records even when the search query contains spelling variations.
- **State Filter:** Filter company records by state.
- **Company Status Filter:** Filter companies based on their status.
- **Company Directory:** Browse company records in an organized directory.
- **Company Details:** Select a company to explore its available information.
- **Responsive Interface:** Clean interface designed for convenient use across screen sizes.
- **Sample Database:** Includes 600 company records stored in CSV format.


## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application functionality |
| CSS | Styling and responsive design |
| Fuse.js | Fuzzy search |
| PapaParse | CSV data parsing |
| Lucide React | Icons |
| Git & GitHub | Version control and source code |
| Vercel | Deployment and hosting |

## Project Structure

```text
filesure-company-search/
│
├── ai-chats/
│   ├── Company Search Project Guide.md
│   ├── Company Search Project Guide (1).md
│   ├── attachments/
│   └── images/
│
├── public/
│   ├── data/
│   │   └── companies.csv
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Getting Started

Follow these steps to run FileSure locally.

### 1. Clone the repository

```bash
git clone https://github.com/SamarthYadav04/filesure-company-search.git
```

### 2. Navigate to the project directory

```bash
cd filesure-company-search
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Data Information

The project currently uses a CSV-based sample company database containing 600 records.

The data is loaded from:

```text
public/data/companies.csv
```

**Note:** FileSure currently demonstrates company discovery using its included sample dataset. It is not a live integration with an official company registry.

## Deployment

The application is deployed using Vercel and connected to the GitHub repository.

**Live Application:** https://filesure-company-search-beige.vercel.app/

## AI Assistance and Development Documentation

AI-assisted development conversations used during this project are included in the `ai-chats/` directory.

These Markdown files preserve the project development discussions and their continuation.

## Author

**Samarth Yadav**

GitHub: https://github.com/SamarthYadav04

---

*FileSure – Making company discovery simpler.*