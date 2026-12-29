USER

Hi Samarth,

We enjoyed your answers. The next step is a small project: Company search. It takes about 3 hours, and you can use any AI tools you like.

You have 72 hours. Please send it on your page by Thursday, 31 December at 11:59 pm India time

# Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Thursday, 31 December at 11:59 pm India time**.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[**Download the company list (CSV)**](https://careers.filesure.in/public/data/companies.csv)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

**Take-home project**

**Company search**

**Send it byThursday, 31 December at 11:59 pm India time3 days left**

**What to send**

1. **Live page**
2. **GitHub repository**
3. **AI chats**
4. **Video**

so i got this mail from the company now tell me what exactly to do here and how to do

---

ASSISTANT

First of all, congratulations! 🎉 This is a good opportunity, especially because FileSure is giving you a chance to demonstrate your practical skills with AI.

I want you to take this project seriously. This is not just a college assignment. **This is a placement assessment**, and they will evaluate your ability to build something, use AI effectively, identify mistakes, and explain your work.

The good news is that you don't need to be an expert developer to complete this. We can build it step by step using ChatGPT, VS Code and GitHub.

I'll explain exactly what they expect, what you need to build, which tools to use, and how to submit everything.

# 1. What exactly is the company asking you to build?

They want you to create a **Company Search Website**.

Imagine someone visits FileSure and wants to find an Indian company.

They might search for:

- Tata Consultancy Services
- TCS
- Tata Consultancy Servces (misspelled)
- A company's CIN (Corporate Identification Number)
- A company's previous registered name

Your website should identify the correct company and display its information.

You have been given a CSV file containing 600 fictional companies. You need to build your search system using that data.

**Example: Your finished website** (Target design)

# FileSure

Company Intelligence

# Find the right company.

Search registered companies and LLPs across India.

Search company name, CIN or old name...

State

All states

Status

All statuses

SEARCH RESULTS · EXAMPLE

**ABC Technologies Private Limited**

CIN: U72900MH2020PTC123456

Maharashtra (Active)

---

**ABC Technology Solutions LLP**

LLPIN: AAB-1234

Karnataka (Inactive)

This is an illustrative design, not actual CSV data.

Your actual project should have these features:

| Feature | What it means |
|--------|--------|
| Smart search | Find companies even with spelling mistakes |
| Old-name search | Find a company using its previous name |
| CIN/LLPIN search | Search using registration number |
| State filter | Filter companies by state |
| Status filter | Active, inactive, etc. |
| Similar results | Show companies with similar names |
| Empty state | Explain what to do when no results are found |
| Responsive design | Work properly on mobile and laptop |

# 2. Which technologies should you use?

I recommend keeping the project simple but professional.

**React + Vite**

Frontend and website structure

---

**Tailwind CSS**

Professional responsive styling

---

**JavaScript**

Search, fuzzy matching and filters

---

**GitHub**

Public source-code repository

---

**Vercel**

Free website deployment

**Why this technology?**

You already have experience with HTML, CSS and JavaScript, and have worked on web development during your Prodigy Infotech internship. React will help you build a clean interface without making the backend unnecessarily complicated.

We can use a CSV parsing library and a fuzzy-search library such as Fuse.js.

You do not need a database or paid hosting for this project.

# 3. Understand the search functionality

This is the most important part of the assessment.

A normal search matches exact text.

For example:

- Input: `ABC Technologies`
- Result: `ABC Technologies Private Limited`

But FileSure specifically wants intelligent search.

We need to handle these situations:

**Case 1: Spelling mistakes**

User searches `Tata Consltancy Services`.

The correct company should still appear.

**Case 2: Old company name**

User searches a previous registered name.

The system should find the company under its current name and indicate the old-name match.

**Case 3: Registration number**

User searches a CIN or LLPIN.

The correct company should appear, ideally as an exact match.

**Case 4: Similar companies**

Suppose the dataset contains:

- ABC Technologies Private Limited
- ABC Technology Solutions Limited
- ABC Technologies LLP

The website should display enough information to distinguish them, such as registration number, state and status.

**Case 5: No results**

If somebody searches `xyzrandomcompany123`, don't just show a blank screen.

Display something like:

"No companies found. Check your spelling, try an old company name, or search using a CIN/LLPIN."

These details will make a significant difference in your evaluation.

# 4. How we will build the project

Let's divide the work into six phases so you don't get confused.

## Phase 1 — Download and understand the dataset

First download the official CSV:

**companies.csv**

600 fictional company records · Official assignment dataset

[Download CSV](<https://careers.filesure.in/public/data/companies.csv>)

(Required)

Open it in Excel or VS Code.

Understand:

- What columns are available?
- Which column contains company names?
- Is there a separate old-name column?
- Where are CIN/LLPIN, state and status stored?
- Are there missing values or duplicate records?

**Important:** Don't assume the column names. We will build the search according to the actual CSV structure.

## Phase 2 — Set up your development environment

You will need:

1. VS Code
2. Node.js (LTS version)
3. Git
4. A GitHub account

Check whether Node.js and Git are installed by opening the VS Code terminal and running:

```bash
node -v
npm -v
git --version
```

Create your project:

```bash
npm create vite@latest filesure-company-search -- --template react
cd filesure-company-search
npm install
npm install fuse.js papaparse lucide-react
npm run dev
```

This creates your React application.

- `fuse.js` – spelling-tolerant search.
- `papaparse` – reading the CSV file.
- `lucide-react` – professional icons.

We can add Tailwind CSS for styling after the initial setup.

## Phase 3 — Build the search engine

This is where most of your technical work happens.

I recommend this architecture:

**User enters a search query**

Company name / Old name / CIN / LLPIN

**Search processing**

Normalize text · Remove unnecessary spaces · Handle case differences

**Matching engine**

Exact match + CIN match + old-name match + fuzzy search

**Apply filters**

State + company status

**Display ranked results**

Company name · CIN · State · Status · Match reason

One important technical decision: don't use fuzzy matching alone.

Use this priority:

1. Exact CIN/LLPIN match.
2. Exact current company name.
3. Exact old company name.
4. Approximate current company name.
5. Approximate old company name.

This will prevent a misspelled company name from outranking an exact registration-number match.

Also, don't let filters accidentally remove exact matches just because a user selected the wrong state. Filters should work consistently with the search results.

## Phase 4 — Design the website

I recommend a clean, professional financial-data platform design.

Take inspiration from FileSure's actual website: FileSure official website.

Our design should have:

- A professional navigation bar.
- A clear search heading.
- A large search bar.
- State and status dropdowns.
- Search results with well-organized company details.
- Clear match indicators.
- A useful no-results page.
- A mobile-friendly layout.

Don't make it look like a college practical or a basic HTML assignment.

The intended users are Chartered Accountants, lawyers and business owners. They should immediately understand how to use it.

## Phase 5 — Deploy and publish

After testing, upload the project to GitHub.

Create a public repository named:

`filesure-company-search`

Then deploy the React application using:

- [Vercel](<https://vercel.com/>) – recommended.
- [GitHub](<https://github.com/>) – source-code repository.

Once deployed, you will have a public website URL that the recruitment team can access without signing in.

## Phase 6 — Prepare the required submission

This is extremely important. They require four deliverables, not just the website.

**Final submission checklist**

---

**1. Live website**

Your deployed company-search application.

**2. Public GitHub repository**

All source code, README, setup instructions and dataset.

**3. Complete AI conversations**

Share links to your AI chats and save unedited Markdown exports in an `ai-chats` folder inside GitHub.

**4. Project demonstration video**

Approximately 5 minutes, maximum 10 minutes. Screen sharing and camera on.

### Important: AI chat submission

This is unusual and particularly important.

They are evaluating how you work with AI, not just your final code.

You must:

- Save the actual conversations with ChatGPT and any other AI tools you use.
- Export the complete chats as Markdown files.
- Keep your original prompts and the AI's responses.
- Don't rewrite or summarize the chats.
- Put all Markdown files inside `ai-chats/` in your GitHub repository.

You can use a chat-export browser extension. Open each exported Markdown file and verify that your own messages are included in full.

### Important: Video submission

Don't prepare a memorized script. They specifically say that reading an AI-written script can disqualify you.

Instead, demonstrate:

1. How you search for a company.
2. How spelling mistakes are handled.
3. How old names work.
4. How filters work.
5. How you designed the application.
6. One mistake AI made and how you corrected it.

Be prepared to explain the actual implementation in your own words.

# 5. Your 72-hour execution plan

Your deadline is **Thursday, 31 December 2026, at 11:59 PM IST**.

Although the assignment estimates three hours, I recommend using the available time to test and polish the project.

| Day | What you should complete |
|--------|--------|
| 28 December | Understand CSV, install tools, initialize React |
| 29 December | Complete search engine and filters |
| 30 December | Finish UI, test edge cases, deploy |
| 31 December | GitHub cleanup, AI chat exports, video and submission |

Don't spend all your time making the website beautiful while ignoring the search logic. Functionality and AI steering together account for 55% of the score.

# 6. How they will evaluate you

**Assessment breakdown**

Pay special attention to AI steering (35%).

This means you should not simply ask ChatGPT:

"Build me a company search website."

Instead, work like a developer:

- First ask AI to inspect the dataset.
- Ask it to propose a search architecture.
- Ask it to implement one feature at a time.
- Test the output yourself.
- Identify incorrect behaviour.
- Give AI specific feedback and ask it to fix the problem.
- Verify the correction.

Keep these interactions in your actual AI chat history.

# 7. Let's start building it together

I suggest we use **ChatGPT + VS Code + React + GitHub + Vercel**.

I'll guide you step by step. We'll work on the real project, not just generate code and hope it works.

I already know you have worked with HTML, CSS, JavaScript, GitHub and web development, so we can build on those skills.

**Your first task:**

Please download the official `companies.csv` file from the assignment and upload it here in ChatGPT.

I want to inspect the actual 600 records before we write any code.

Once you upload it, we'll do the following:

1. Understand all CSV columns and data.
2. Identify the tricky company-name combinations.
3. Decide the search algorithm.
4. Create the React project on your Windows laptop.
5. Build the website step by step.
6. Test it against difficult searches.
7. Deploy and prepare all four submission requirements.

**One piece of advice:** Don't try to make AI do everything without understanding it. During the next interview round, they may ask you to change your application live. You should be able to explain what each major part does.

Let's aim to submit something that looks and behaves like a real FileSure product, not a college assignment. 💪

> Export note: Interactive layout shown as static text; dynamic content may be unavailable.

---

ASSISTANT

---

USER

so lets start the project i have deadline and also i have to make it designable and impressive now tell me step by step how to work

---

ASSISTANT

Let's start! We'll build this as a proper product that could realistically be launched on FileSure.in.

Since your deadline is **31 December at 11:59 PM**, we have roughly two days. We'll work in small steps, and I want you to run and test each step before moving forward.

# Our project: FileSure Company Search

(Project roadmap) 29–31 December

# Company Intelligence Platform

A modern company discovery and search experience for Indian businesses and professionals.

**Smart search**

Typo-tolerant matching

**Advanced filters**

State and status

**Company profiles**

Useful registration details

**Responsive UI**

Laptop and mobile

## Step 1. Prepare your laptop

We will use these tools:

| Tool | Purpose |
|--------|--------|
| VS Code | Write and manage code |
| React + Vite | Build the website |
| JavaScript | Search functionality |
| Fuse.js | Fuzzy search |
| PapaParse | Read CSV |
| Lucide React | Icons |
| GitHub | Store code |
| Vercel | Publish website |

### 1.1 Check installed software

Open VS Code.

Go to:

`Terminal → New Terminal`

Run these commands one by one:

```powershell
node -v
npm -v
git --version
```

Expected: version numbers for all three commands.

If any command gives an error, send me a screenshot. We'll fix it.

## Step 2. Download the company dataset

This is the most important input to our application.

**companies.csv**

Provided by FileSure · 600 fictional companies

[Download company dataset](https://careers.filesure.in/public/data/companies.csv)

After downloading:

1. Find `companies.csv` in your Downloads folder.
2. Open it in Excel or VS Code.
3. Check whether the file opens correctly.
4. Upload the CSV here in this conversation.

**Why am I asking you to upload it?**

I want to inspect the actual column names, company names, old names, registration numbers, states and statuses before designing the search engine.

We shouldn't write code based on assumptions about the dataset.

## Step 3. Create your React project

After confirming Node.js is working, open the VS Code terminal and run:

**Command 1 — Create the application**

```powershell
npm create vite@latest filesure-company-search -- --template react
```

If it asks for confirmation, select Yes.

**Command 2 — Enter the folder**

```powershell
cd filesure-company-search
```

**Command 3 — Install dependencies**

```powershell
npm install
```

**Command 4 — Install our libraries**

```powershell
npm install fuse.js papaparse lucide-react
```

**Command 5 — Start the website**

```powershell
npm run dev
```

You should see something similar to:

```text
VITE ready

Local: http://localhost:5173/
```

Open that address in Chrome.

If the default Vite page appears, congratulations! Your development environment is ready.

## Step 4. Our planned website structure

We will build the following structure, but first we'll inspect the CSV and finalize the data model.

```text
filesure-company-search/
│
├── public/
│   └── data/
│       └── companies.csv
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── CompanyCard.jsx
│   │   └── EmptyState.jsx
│   │
│   ├── data/
│   │   └── loadCompanies.js
│   │
│   ├── utils/
│   │   └── searchEngine.js
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── ai-chats/
├── index.html
├── package.json
└── README.md
```

This separation will also help us explain the system architecture during your interview.

## Step 5. Design direction

I want the design to look like a premium business intelligence platform.

Our design direction:

- Background: soft off-white.
- Primary colour: deep navy.
- Accent: professional blue.
- Typography: Inter or a similar clean sans-serif.
- Cards: subtle borders, rounded corners and restrained shadows.
- Search: prominent, central and easy to understand.
- Results: structured company information rather than cluttered tables.

We'll avoid excessive animations, unnecessary gradients and decorative elements.

The interface should feel trustworthy because the target customers include CAs, lawyers and business owners.

## Step 6. How we'll divide the remaining work

1. **29 December — Foundation**
   
   (Start now)
   
   - Environment setup
   - Dataset inspection
   - Project initialization
   - UI design foundation
2. **30 December — Main development**
   
   - CSV integration
   - Smart search
   - Old-name and CIN matching
   - State and status filters
   - Result cards and empty states
   - Responsive design
3. **31 December — Delivery**
   
   - Test difficult searches
   - Fix bugs and polish UI
   - GitHub push
   - Vercel deployment
   - Export AI conversations
   - Record demonstration video
   - Submit everything

---

# Your first two tasks

Let's not jump into writing 500 lines of code immediately.

**Setup checklist**
**1. Is Node.js installed on your laptop?**

Yes, installed

No, need to install

Not sure

---

**2. Do you have VS Code installed?**

Yes

No

---

**3. Have you downloaded the CSV?**

Downloaded and ready to upload

Not yet

[Submit setup status]

**Also upload `companies.csv` here.**

Once you do that, we'll start building the actual application. I'll give you the exact code, tell you which file to open, where to paste it, which command to run and how to verify the output.

One final thing: keep every genuine AI conversation for this assessment. We want to preserve your actual development process, including mistakes, debugging and improvements, because that's part of what FileSure is evaluating. 💪

> Export note: Interactive layout shown as static text; dynamic content may be unavailable.

---

USER

![image.webp](images/image.png)

[Attachment: companies.csv](attachments/companies.csv)

[Attachment: image.webp](attachments/image.webp)

---

ASSISTANT

Perfect, Samarth! You're on the right track. I've checked your screenshot.

(Project folder created successfully)

Your VS Code is already open at:

```text
C:\Users\samar\filesure-company-search
```

I can see that:

- React + Vite project is created.
- `node_modules` is present, so dependencies have been installed.
- `src` contains `App.jsx`, `App.css`, `index.css` and `main.jsx`.
- Your VS Code terminal is already in the correct project directory.

**Don't create another project. We'll continue with this one.**

# Step 1A. Dataset inspection — completed

I've inspected your uploaded CSV. Here is what we actually have:

# 600

Company records

# 7

Data columns

# 10

States

# 4

Company statuses

### Actual CSV columns

| Column | Meaning |
|--------|--------|
| `company_number` | Company registration number |
| `name` | Current company name |
| `old_name` | Previous registered name |
| `state` | Registered state |
| `incorporated` | Incorporation date |
| `status` | Company status |
| `paid_up_capital_inr` | Paid-up capital in INR |

Some important findings:

- 90 companies have previous names.
- 510 companies have no previous name.
- 4 statuses: Active, Amalgamated, Strike Off and Under Liquidation.
- There are repeated current company names. This is important: our search must distinguish companies using their registration numbers, states and statuses.
- No missing registration numbers or current names.

This gives us some useful edge cases to test later.

# Step 1B. Put the CSV inside your project

Now let's move the dataset into your React application.

In your VS Code terminal, execute these commands one by one:

**1. Create a data folder inside public**

```powershell
New-Item -ItemType Directory -Force -Path public\data
```

**2. Copy your downloaded CSV into it**

If you downloaded the file into your normal Downloads folder:

```powershell
Copy-Item "$HOME\Downloads\companies.csv" "public\data\companies.csv"
```

If PowerShell says it cannot find the file, tell me where your downloaded CSV is located.

**3. Verify the file**

```powershell
Get-Item public\data\companies.csv
```

You should see the file information.

Your folder should now look like this:

```text
filesure-company-search/
│
├── public/
│   ├── data/
│   │   └── companies.csv
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
├── node_modules/
├── package.json
└── vite.config.js
```

# Step 1C. Check the libraries

Run:

```powershell
npm list fuse.js papaparse lucide-react
```

If all three are installed, we can move forward.

---

## What I need from you now

Send me:

1. A screenshot after copying the CSV into `public/data`.
2. The output of `npm list fuse.js papaparse lucide-react`.

Then we'll start **Step 2: Building the actual FileSure interface** — navigation, premium search section, filters, company cards and responsive styling.

We'll make the interface impressive first, then connect the intelligent search engine without compromising functionality.

> Export note: Interactive layout shown as static text; dynamic content may be unavailable.

---

USER

PS C:\Users\samar\filesure-company-search> pwd

Path                                  
----                                  
C:\Users\samar\filesure-company-search

PS C:\Users\samar\filesure-company-search> New-Item -ItemType Directory -Force -Path public\data

    Directory: C:\Users\samar\filesure-company-search\public

Mode                 LastWriteTime         Length Name                                                               
----                 -------------         ------ ----                                                               
d-----        29-12-2026     10:55                data                                                               

PS C:\Users\samar\filesure-company-search> Copy-Item "$HOME\Downloads\companies.csv" "public\data\companies.csv"
PS C:\Users\samar\filesure-company-search> Get-Item public\data\companies.csv

    Directory: C:\Users\samar\filesure-company-search\public\data

Mode                 LastWriteTime         Length Name                                                               
----                 -------------         ------ ----                                                               
-a----        29-12-2026     09:57          61117 companies.csv                                                      

PS C:\Users\samar\filesure-company-search> npm list fuse.js papaparse lucide-react
filesure-company-search@0.0.0 C:\Users\samar\filesure-company-search
├── fuse.js@7.5.0
├── lucide-react@1.96.0
└── papaparse@5.7.2

---

ASSISTANT

Excellent, Samarth! (Step 1 completed)

Everything is working correctly:

- CSV copied successfully into `public/data/companies.csv`.
- All three libraries are installed.
- Your project is in the correct directory.
- No installation errors.

We can now start building the actual application.

# Step 2 — Build the FileSure website

We're going to create the first working version with the following features:

1. Premium navigation bar.
2. Professional company-search hero section.
3. Search input with a clear button.
4. State and status filters.
5. Company result cards.
6. Search result count.
7. Loading and no-results states.
8. Responsive design.

We'll also connect the real CSV data now, rather than designing with fake company information.

## 2.1 Open App.jsx

In VS Code:

1. Click `src` in the Explorer.
2. Click `App.jsx`.
3. Select all existing code using `Ctrl + A`.
4. Delete it.

Paste the following code.

```jsx

import { useEffect, useMemo, useState } from "react";
import Papa from "papaparse";
import Fuse from "fuse.js";
import {
  Search,
  Building2,
  MapPin,
  CalendarDays,
  IndianRupee,
  X,
  SlidersHorizontal,
  ArrowUpRight,
  FileSearch,
  RefreshCw,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import "./App.css";

const normalize = (value = "") =>
  String(value).toLowerCase().trim().replace(/[^a-z0-9]/g, "");

const formatCapital = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

function App() {
  const [companies, setCompanies] = useState([]);
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("All states");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/data/companies.csv")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load company data.");
        return response.text();
      })
      .then((csvText) => {
        const parsed = Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          transformHeader: (header) => header.trim(),
        });

        setCompanies(parsed.data);
        setLoading(false);
      })
      .catch(() => {
        setError("We couldn't load the company database. Please refresh the page.");
        setLoading(false);
      });
  }, []);

  const states = useMemo(
    () => [...new Set(companies.map((company) => company.state).filter(Boolean))].sort(),
    [companies]
  );

  const statuses = useMemo(
    () => [...new Set(companies.map((company) => company.status).filter(Boolean))].sort(),
    [companies]
  );

  const fuse = useMemo(
    () =>
      new Fuse(companies, {
        keys: [
          { name: "name", weight: 0.55 },
          { name: "old_name", weight: 0.3 },
          { name: "company_number", weight: 0.15 },
        ],
        threshold: 0.38,
        ignoreLocation: true,
        includeScore: true,
        minMatchCharLength: 2,
      }),
    [companies]
  );

  const results = useMemo(() => {
    const searchText = query.trim();
    let matches;

    if (!searchText) {
      matches = companies.map((company) => ({
        item: company,
        matchType: "Company record",
      }));
    } else {
      const normalizedQuery = normalize(searchText);

      const exactNumber = companies
        .filter((company) => normalize(company.company_number) === normalizedQuery)
        .map((item) => ({ item, matchType: "Exact registration number" }));

      const exactCurrent = companies
        .filter((company) => normalize(company.name) === normalizedQuery)
        .map((item) => ({ item, matchType: "Exact company name" }));

      const exactOld = companies
        .filter((company) => normalize(company.old_name) === normalizedQuery)
        .map((item) => ({ item, matchType: "Previous company name" }));

      const exactItems = [...exactNumber, ...exactCurrent, ...exactOld];
      const exactIds = new Set(exactItems.map(({ item }) => item.company_number));

      const fuzzyItems = fuse.search(searchText)
        .filter(({ item }) => !exactIds.has(item.company_number))
        .map(({ item }) => {
          const currentName = normalize(item.name);
          const oldName = normalize(item.old_name);

          return {
            item,
            matchType:
              oldName && oldName.includes(normalizedQuery)
                ? "Similar previous name"
                : currentName.includes(normalizedQuery)
                  ? "Similar company name"
                  : "Closest match",
          };
        });

      matches = [...exactItems, ...fuzzyItems];
    }

    return matches
      .filter(({ item }) =>
        stateFilter === "All states" || item.state === stateFilter
      )
      .filter(({ item }) =>
        statusFilter === "All statuses" || item.status === statusFilter
      );
  }, [companies, query, stateFilter, statusFilter, fuse]);

  const visibleResults = results.slice(0, query.trim() ? 50 : 8);

  const clearFilters = () => {
    setQuery("");
    setStateFilter("All states");
    setStatusFilter("All statuses");
  };

  const getStatusClass = (status) => {
    if (status === "Active") return "active";
    if (status === "Amalgamated") return "amalgamated";
    if (status === "Strike Off") return "struck";
    return "liquidation";
  };

  return (
    <div className="app-shell">
      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon"><Building2 size={22} /></span>
          <span>filesure<span className="brand-dot">.</span></span>
        </a>

        <div className="nav-center">
          <span className="nav-link selected">Company Search</span>
          <span className="nav-link">Company Intelligence</span>
        </div>

        <div className="nav-right">
          <span className="india-label">INDIA</span>
          <span className="nav-divider" />
          <span className="nav-caption">Business records, simplified.</span>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-inner">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              INDIA'S COMPANY DISCOVERY PLATFORM
            </div>

            <h1>
              Find the right company.
              <br />
              <span>Know who you're dealing with.</span>
            </h1>

            <p className="hero-description">
              Search registered companies by name, previous name or
              registration number. Get the details that matter, all in one place.
            </p>

            <div className="search-panel">
              <div className="search-input-wrap">
                <Search size={22} className="search-icon" />
                <input
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search company name, old name or CIN..."
                  aria-label="Search companies"
                />
                {query && (
                  <button
                    className="clear-search"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                  >
                    <X size={18} />
                  </button>
                )}
                <span className="keyboard-hint">SEARCH</span>
              </div>

              <div className="filter-row">
                <div className="filter-heading">
                  <SlidersHorizontal size={15} />
                  <span>FILTER BY</span>
                </div>

                <label className="filter-select">
                  <MapPin size={15} />
                  <select
                    value={stateFilter}
                    onChange={(event) => setStateFilter(event.target.value)}
                    aria-label="Filter by state"
                  >
                    <option>All states</option>
                    {states.map((state) => (
                      <option key={state}>{state}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} />
                </label>

                <label className="filter-select">
                  <ShieldCheck size={15} />
                  <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                    aria-label="Filter by status"
                  >
                    <option>All statuses</option>
                    {statuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} />
                </label>

                {(query || stateFilter !== "All states" ||
                  statusFilter !== "All statuses") && (
                  <button className="reset-button" onClick={clearFilters}>
                    Reset all <X size={13} />
                  </button>
                )}
              </div>
            </div>

            <div className="hero-note">
              <ShieldCheck size={15} />
              <span>Search across company records in our sample database.</span>
              <span className="note-separator">·</span>
              <span>600 records</span>
            </div>
          </div>
        </section>

        <section className="results-section">
          <div className="results-header">
            <div>
              <div className="section-kicker">COMPANY DIRECTORY</div>
              <h2>{query ? "Search results" : "Explore companies"}</h2>
              <p>
                {loading
                  ? "Loading company records..."
                  : `${results.length} ${results.length === 1 ? "company" : "companies"} found`}
                {query && ` for "${query}"`}
              </p>
            </div>

            <div className="database-status">
              <span className="status-pulse" />
              <span>{loading ? "Loading database" : "Database connected"}</span>
            </div>
          </div>

          {loading && (
            <div className="message-panel">
              <RefreshCw className="spin" size={25} />
              <h3>Loading company records</h3>
              <p>Getting the latest records from the provided dataset.</p>
            </div>
          )}

          {!loading && error && (
            <div className="message-panel error-panel">
              <FileSearch size={30} />
              <h3>Unable to load records</h3>
              <p>{error}</p>
              <button className="secondary-button" onClick={() => window.location.reload()}>
                Refresh page
              </button>
            </div>
          )}

          {!loading && !error && results.length === 0 && (
            <div className="message-panel">
              <div className="empty-icon"><FileSearch size={28} /></div>
              <h3>No companies found</h3>
              <p>
                We couldn't find a company matching your search.
                Try a different spelling, a previous company name or its registration number.
              </p>
              <button className="secondary-button" onClick={clearFilters}>
                Clear search and filters
              </button>
            </div>
          )}

          {!loading && !error && results.length > 0 && (
            <>
              <div className="company-list">
                {visibleResults.map(({ item, matchType }) => (
                  <article className="company-card" key={item.company_number}>
                    <div className="company-main">
                      <div className="company-symbol">
                        <Building2 size={22} />
                      </div>

                      <div className="company-info">
                        <div className="company-name-row">
                          <h3>{item.name}</h3>
                          <span className={`status-badge ${getStatusClass(item.status)}`}>
                            <span className="badge-dot" />
                            {item.status}
                          </span>
                        </div>

                        <div className="company-number">
                          <span>REGISTRATION NO.</span>
                          <strong>{item.company_number}</strong>
                        </div>

                        {item.old_name && (
                          <div className="old-name">
                            Previously known as: <strong>{item.old_name}</strong>
                          </div>
                        )}

                        {query && (
                          <div className="match-label">{matchType}</div>
                        )}
                      </div>

                      <ArrowUpRight className="card-arrow" size={20} />
                    </div>

                    <div className="company-details">
                      <div className="detail-item">
                        <MapPin size={15} />
                        <span>{item.state}</span>
                      </div>
                      <div className="detail-item">
                        <CalendarDays size={15} />
                        <span>Incorporated {item.incorporated}</span>
                      </div>
                      <div className="detail-item">
                        <IndianRupee size={15} />
                        <span>Capital: {formatCapital(item.paid_up_capital_inr)}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {results.length > visibleResults.length && (
                <p className="more-results">
                  Showing the first {visibleResults.length} of {results.length} results.
                  Refine your search to narrow them down.
                </p>
              )}
            </>
          )}
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="footer-brand">filesure<span>.</span></a>
        <p>Company records, made easier to discover.</p>
        <span className="footer-note">DEMO · FICTIONAL DATASET</span>
      </footer>
    </div>
  );
}

export default App;
```

## 2.2 Open App.css

Now click `src/App.css`.

Press `Ctrl + A`, delete the existing code and paste this styling.

```css

@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

#root {
  min-height: 100vh;
}

* {
  box-sizing: border-box;
}

.app-shell {
  min-height: 100vh;
  background: #f7f8fa;
  color: #182536;
  font-family: 'DM Sans', sans-serif;
}

.navbar {
  height: 76px;
  background: #ffffff;
  border-bottom: 1px solid #e9edf2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 7.5%;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: #132c48;
  font-family: 'Manrope', sans-serif;
  font-weight: 800;
  font-size: 25px;
  letter-spacing: -1.3px;
}

.brand-icon {
  background: #eaf2ff;
  color: #2463b9;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: grid;
  place-items: center;
}

.brand-dot,
.footer-brand span {
  color: #3979d6;
}

.nav-center {
  display: flex;
  align-items: center;
  gap: 34px;
}

.nav-link {
  font-size: 13px;
  color: #68778a;
  font-weight: 500;
}

.nav-link.selected {
  color: #245da9;
  font-weight: 700;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.india-label {
  color: #315f9d;
  font-size: 10px;
  letter-spacing: 1.4px;
  font-weight: 800;
}

.nav-divider {
  height: 18px;
  width: 1px;
  background: #dce2e9;
}

.nav-caption {
  font-size: 11px;
  color: #8792a0;
}

.hero {
  background:
    radial-gradient(ellipse at 80% 5%, rgba(57, 121, 214, 0.15), transparent 37%),
    linear-gradient(120deg, #10243d 0%, #173b63 58%, #1b4774 100%);
  color: #ffffff;
  padding: 83px 24px 63px;
  position: relative;
  overflow: hidden;
}

.hero::after {
  content: '';
  position: absolute;
  width: 420px;
  height: 420px;
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 50%;
  right: -140px;
  top: -190px;
  pointer-events: none;
}

.hero-inner {
  max-width: 1050px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #a9c9ef;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 24px;
}

.eyebrow-dot,
.status-pulse {
  width: 7px;
  height: 7px;
  background: #58cba3;
  border-radius: 50%;
  display: inline-block;
}

.hero h1 {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(34px, 5vw, 55px);
  letter-spacing: -2.6px;
  line-height: 1.17;
  margin: 0;
  font-weight: 800;
}

.hero h1 span {
  color: #9dc5f4;
}

.hero-description {
  color: #c0d0e1;
  font-size: 15px;
  line-height: 1.8;
  max-width: 620px;
  margin: 22px 0 34px;
}

.search-panel {
  background: #ffffff;
  border-radius: 13px;
  padding: 10px;
  max-width: 900px;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.19);
}

.search-input-wrap {
  display: flex;
  align-items: center;
  min-height: 57px;
  padding: 0 13px;
  gap: 14px;
}

.search-icon {
  color: #356db5;
  flex-shrink: 0;
}

.search-input-wrap input {
  border: none;
  outline: none;
  width: 100%;
  min-width: 0;
  color: #172c45;
  font: inherit;
  font-size: 15px;
  background: transparent;
}

.search-input-wrap input::placeholder {
  color: #9aa5b3;
}

.keyboard-hint {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #8b99aa;
  background: #f1f4f7;
  padding: 7px 9px;
  border-radius: 5px;
}

.clear-search {
  border: 0;
  background: #f1f4f7;
  color: #64748b;
  border-radius: 7px;
  padding: 7px;
  cursor: pointer;
  display: flex;
}

.filter-row {
  border-top: 1px solid #edf0f4;
  padding: 12px 9px 3px;
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.filter-heading {
  color: #8b96a5;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 7px;
}

.filter-select {
  border: 1px solid #e5eaf0;
  border-radius: 7px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  color: #617186;
  background: #ffffff;
}

.filter-select select {
  border: 0;
  outline: 0;
  background: transparent;
  color: #405269;
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  appearance: none;
  min-width: 100px;
}

.reset-button {
  border: none;
  background: transparent;
  color: #3472bd;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.hero-note {
  margin-top: 20px;
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 11px;
  color: #a9bfd7;
  flex-wrap: wrap;
}

.hero-note svg {
  color: #80d8b9;
}

.note-separator {
  opacity: 0.5;
}

.results-section {
  max-width: 1050px;
  margin: 0 auto;
  padding: 54px 24px 75px;
}

.results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.section-kicker {
  color: #4777b0;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.8px;
  margin-bottom: 8px;
}

.results-header h2 {
  font-family: 'Manrope', sans-serif;
  font-size: 26px;
  letter-spacing: -0.8px;
  color: #1a2d43;
  margin: 0 0 5px;
}

.results-header p {
  margin: 0;
  font-size: 12px;
  color: #8793a2;
}

.database-status {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 13px;
  border: 1px solid #dfece7;
  border-radius: 30px;
  background: #f5fbf8;
  color: #44846c;
  font-size: 10px;
  font-weight: 700;
}

.company-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.company-card {
  background: #ffffff;
  border: 1px solid #e8edf2;
  border-radius: 11px;
  padding: 21px 23px;
  transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
}

.company-card:hover {
  border-color: #b7cce6;
  box-shadow: 0 8px 25px rgba(29, 63, 101, 0.07);
  transform: translateY(-2px);
}

.company-main {
  display: flex;
  align-items: flex-start;
  gap: 15px;
}

.company-symbol {
  width: 44px;
  height: 44px;
  border-radius: 9px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  color: #3c73b5;
  background: #eef4fb;
}

.company-info {
  flex: 1;
  min-width: 0;
}

.company-name-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 11px;
}

.company-name-row h3 {
  color: #20354d;
  font-size: 15px;
  font-weight: 700;
  margin: 0;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 20px;
  font-size: 9px;
  font-weight: 700;
}

.badge-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}

.active {
  background: #e9f7ef;
  color: #218253;
}

.amalgamated {
  background: #edf3fc;
  color: #3768a4;
}

.struck {
  background: #fff2ed;
  color: #bb684b;
}

.liquidation {
  background: #fff4e3;
  color: #a96d1f;
}

.company-number {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 9px;
  flex-wrap: wrap;
}

.company-number span {
  font-size: 8px;
  letter-spacing: 0.9px;
  color: #9aa5b1;
  font-weight: 700;
}

.company-number strong {
  color: #59718d;
  font-size: 11px;
  font-weight: 600;
}

.old-name {
  color: #8895a5;
  font-size: 11px;
  margin-top: 9px;
}

.old-name strong {
  color: #536d8b;
  font-weight: 600;
}

.match-label {
  display: inline-block;
  color: #3c6fa9;
  background: #eff5fc;
  font-size: 9px;
  padding: 5px 8px;
  border-radius: 5px;
  margin-top: 10px;
  font-weight: 700;
}

.card-arrow {
  color: #9aabba;
  flex-shrink: 0;
}

.company-details {
  margin: 18px 0 0 59px;
  padding-top: 14px;
  border-top: 1px solid #f0f2f5;
  display: flex;
  flex-wrap: wrap;
  gap: 14px 27px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 10px;
  color: #7a899a;
}

.detail-item svg {
  color: #7292b8;
}

.more-results {
  text-align: center;
  color: #77889b;
  font-size: 11px;
  margin-top: 22px;
}

.message-panel {
  background: #ffffff;
  border: 1px solid #e8edf2;
  border-radius: 12px;
  padding: 55px 25px;
  text-align: center;
  color: #708095;
}

.message-panel h3 {
  color: #263c54;
  font-size: 17px;
  margin: 15px 0 8px;
}

.message-panel p {
  max-width: 440px;
  margin: 0 auto;
  line-height: 1.7;
  font-size: 12px;
}

.empty-icon {
  background: #eff4fa;
  color: #527cae;
  width: 55px;
  height: 55px;
  border-radius: 50%;
  margin: auto;
  display: grid;
  place-items: center;
}

.secondary-button {
  border: 1px solid #cbd9e9;
  border-radius: 7px;
  background: #ffffff;
  color: #326aa9;
  padding: 10px 16px;
  margin-top: 20px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.error-panel > svg {
  color: #c36d55;
}

.spin {
  animation: spin 1.2s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.footer {
  border-top: 1px solid #e7ebf0;
  padding: 24px 7.5%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  background: #ffffff;
}

.footer-brand {
  color: #233c58;
  text-decoration: none;
  font-size: 18px;
  font-weight: 800;
}

.footer p {
  color: #909ba8;
  font-size: 10px;
}

.footer-note {
  color: #91a0af;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
}

@media (max-width: 760px) {
  .navbar {
    height: 65px;
    padding: 0 20px;
  }

  .nav-center,
  .nav-right {
    display: none;
  }

  .hero {
    padding: 60px 20px 45px;
  }

  .hero h1 {
    letter-spacing: -1.6px;
  }

  .hero-description {
    font-size: 13px;
  }

  .filter-row {
    gap: 9px;
  }

  .filter-heading {
    width: 100%;
  }

  .filter-select {
    flex: 1;
    min-width: 0;
  }

  .filter-select select {
    min-width: 0;
    width: 100%;
  }

  .results-section {
    padding: 38px 17px 50px;
  }

  .results-header {
    align-items: flex-start;
    gap: 12px;
  }

  .database-status {
    font-size: 0;
    padding: 9px;
  }

  .company-card {
    padding: 17px 14px;
  }

  .company-main {
    gap: 11px;
  }

  .company-symbol {
    width: 37px;
    height: 37px;
  }

  .company-name-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .company-name-row h3 {
    font-size: 13px;
    line-height: 1.5;
  }

  .company-details {
    margin-left: 0;
    gap: 12px;
    flex-direction: column;
  }

  .footer {
    padding: 22px;
    flex-wrap: wrap;
  }

  .footer p {
    width: 100%;
    order: 3;
    margin: 0;
  }
}

@media (max-width: 420px) {
  .keyboard-hint {
    display: none;
  }

  .search-input-wrap {
    gap: 9px;
  }

  .search-input-wrap input {
    font-size: 12px;
  }

  .results-header h2 {
    font-size: 22px;
  }
}
```

## 2.3 Open index.css

Click `src/index.css`, select everything and replace it with:

```css

:root {
  font-family: 'DM Sans', sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* {
  box-sizing: border-box;
}

html {
  min-width: 320px;
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

button,
input,
select {
  font-family: inherit;
}
```

## 2.4 Save everything

Press:

```text
Ctrl + S
```

Save all three files:

- `App.jsx`
- `App.css`
- `index.css`

Your existing `main.jsx` should already import `index.css` and render `App`. Don't change it for now.

# Step 2.5 — Run your website

Go to the VS Code terminal.

If the development server isn't running, execute:

```powershell
npm run dev
```

Open the local address shown in the terminal, usually:

`http://localhost:5173/`

(Expected result)

You should see:

- Dark navy-blue hero section.
- FileSure branding.
- Large company search bar.
- State and status filters.
- Company records loaded from your CSV.
- Professional company cards.

# Step 2.6 — Test these things

Once the website opens, try these tests:

| Test | Expected behaviour |
|--------|--------|
| Empty search | Displays company records |
| Search a company name | Displays matching companies |
| Search a CIN | Finds the registration |
| Select a state | Filters results |
| Select a status | Filters results |
| Search random text | Shows a helpful empty state |

Don't worry if some typo searches aren't perfect yet. We'll improve the matching engine in the next development phase.

## Send me your progress

Please share:

1. Screenshot of the website running in Chrome.
2. Any error displayed in the VS Code terminal, if there is one.
3. Whether the company records are visible.

**Next step: Step 3 — Advanced intelligent search.**

We'll improve spelling correction, old-name matching, result ranking, duplicate-company handling and match explanations. These are particularly important because FileSure will test your application with misspelled names and similar companies.

We're building the actual product now. Let's get this first version running! 🚀

---

USER

donee

---

ASSISTANT

Greattt! 🔥 Samarth, let's move to the next phase.

# Step 3 — Test and improve the search engine

Before adding more code, I want to verify that the current version works correctly.

### First, test these 4 things on your website:

1. Search any company name.
2. Search a company using its registration number.
3. Select a state and status from the filters.
4. Search `xyzrandomcompany123` and check the no-results message.

### Send me:

- Screenshot of your website in Chrome.
- Tell me whether all 4 tests worked.
- Any errors in the terminal, if present.

**Our next improvements will include:**

- Better typo tolerance.
- More accurate old-company-name matching.
- Exact-match prioritization.
- Better handling of duplicate company names.
- Highlighting why a company appeared in search results.
- A more polished search experience.

Don't change any code yet. Let's verify the foundation before improving it. 💪

---

USER

done

---

ASSISTANT

Perfect! Let's move forward. 🚀

# Step 3 — Make the search genuinely intelligent

Your current website has basic fuzzy search. Now we'll improve it so it behaves more like a professional company-search platform.

I checked the dataset and found an important challenge:

- There are 600 records.
- 176 records have duplicate company names.
- 90 records have previous company names.
- Registration numbers are unique.

This means simply searching by company name isn't enough. We need to rank matches intelligently and distinguish similar companies.

## 3.1 Our improved search priority

| Priority | Matching method |
|--------|--------|
| 1 | Exact CIN / registration number |
| 2 | Exact current company name |
| 3 | Exact previous company name |
| 4 | Partial registration number |
| 5 | Partial current or previous name |
| 6 | Fuzzy spelling match |

For example, if someone types `Chandka Textiles`, the search should still be able to find `Chandika Textiles`.

If someone searches using a previous name, we should explicitly tell them that the result matched a previous name.

## 3.2 Update the search engine

Open `src/App.jsx`.

Find this existing section:

```jsx
const fuse = useMemo(
  () =>
    new Fuse(companies, {
      keys: [
        { name: "name", weight: 0.55 },
        { name: "old_name", weight: 0.3 },
        { name: "company_number", weight: 0.15 },
      ],
      threshold: 0.38,
      ignoreLocation: true,
      includeScore: true,
      minMatchCharLength: 2,
    }),
  [companies]
);
```

Replace it with:

```jsx

const searchIndexes = useMemo(() => {
  const options = {
    threshold: 0.32,
    ignoreLocation: true,
    includeScore: true,
    minMatchCharLength: 3,
  };

  return {
    current: new Fuse(companies, {
      ...options,
      keys: ["name"],
    }),

    previous: new Fuse(
      companies.filter((company) => company.old_name?.trim()),
      {
        ...options,
        keys: ["old_name"],
      }
    ),

    number: new Fuse(companies, {
      ...options,
      keys: ["company_number"],
    }),
  };
}, [companies]);
```

Now find the entire existing section starting with:

```jsx
const results = useMemo(() => {
```

Select that complete section, including its closing `}, [companies, query, stateFilter, statusFilter, fuse]);`

Replace it with:

```jsx

const results = useMemo(() => {
  const searchText = query.trim();
  let matches = [];

  if (!searchText) {
    matches = companies.map((item) => ({
      item,
      matchType: "Company record",
      priority: 6,
      score: 0,
    }));
  } else {
    const normalizedQuery = normalize(searchText);
    const collected = new Map();

    // Keep the strongest match when a company matches multiple fields.
    const addMatches = (items, matchType, priority, score = 0) => {
      items.forEach((item) => {
        const existing = collected.get(item.company_number);

        if (!existing || priority < existing.priority) {
          collected.set(item.company_number, {
            item,
            matchType,
            priority,
            score,
          });
        }
      });
    };

    // Priority 1: Exact registration number.
    addMatches(
      companies.filter(
        (item) => normalize(item.company_number) === normalizedQuery
      ),
      "Exact registration number",
      1
    );

    // Priority 2: Exact current company name.
    addMatches(
      companies.filter(
        (item) => normalize(item.name) === normalizedQuery
      ),
      "Exact company name",
      2
    );

    // Priority 3: Exact previous company name.
    addMatches(
      companies.filter(
        (item) =>
          item.old_name &&
          normalize(item.old_name) === normalizedQuery
      ),
      "Exact previous company name",
      3
    );

    // Priority 4: Partial registration number.
    if (normalizedQuery.length >= 4) {
      addMatches(
        companies.filter((item) =>
          normalize(item.company_number).includes(normalizedQuery)
        ),
        "Registration number contains your search",
        4
      );
    }

    // Priority 5: Partial current and previous company names.
    addMatches(
      companies.filter((item) =>
        normalize(item.name).includes(normalizedQuery)
      ),
      "Partial company name match",
      5
    );

    addMatches(
      companies.filter(
        (item) =>
          item.old_name &&
          normalize(item.old_name).includes(normalizedQuery)
      ),
      "Previous company name match",
      5
    );

    // Priority 6: Fuzzy matching for spelling mistakes.
    const fuzzyOptions = [
      {
        index: searchIndexes.current,
        label: "Similar company name",
      },
      {
        index: searchIndexes.previous,
        label: "Similar previous name",
      },
      {
        index: searchIndexes.number,
        label: "Similar registration number",
      },
    ];

    fuzzyOptions.forEach(({ index, label }) => {
      index.search(searchText).forEach(({ item, score = 1 }) => {
        const existing = collected.get(item.company_number);

        if (!existing) {
          collected.set(item.company_number, {
            item,
            matchType: label,
            priority: 6,
            score,
          });
        } else if (
          existing.priority === 6 &&
          score < existing.score
        ) {
          collected.set(item.company_number, {
            item,
            matchType: label,
            priority: 6,
            score,
          });
        }
      });
    });

    matches = [...collected.values()].sort(
      (a, b) => a.priority - b.priority || a.score - b.score
    );
  }

  // Apply filters without changing the match priority.
  return matches
    .filter(({ item }) =>
      stateFilter === "All states" || item.state === stateFilter
    )
    .filter(({ item }) =>
      statusFilter === "All statuses" || item.status === statusFilter
    );
}, [companies, query, stateFilter, statusFilter, searchIndexes]);
```

Save the file using `Ctrl + S`.

**What did we improve?**

- Search now checks current and previous names separately.
- Registration-number matching gets higher priority.
- Duplicate records are not accidentally repeated in results.
- Results are ranked by match quality.
- Every result has a clearer explanation of why it appeared.

## 3.3 Test the improved search

Keep your Vite terminal running and refresh Chrome.

Try these searches:

**Test 1 — Exact company name**

`Chandika Textiles Private Limited` (Exact match)

---

**Test 2 — Spelling mistake**

`Chandka Textiles` (Fuzzy match)

---

**Test 3 — Registration number**
`U63241UP2023PTC100000`

---

**Test 4 — Random search**
`xyzrandomcompany123`

(No results)

For Test 1 and 3, you should find the first record in the CSV. Test 2 should find it through approximate matching.

For an old-name test, choose one of the 90 records with an old name in your CSV and search that previous name.

If anything doesn't work, send me the screenshot and we'll debug it.

## What's next?

(Next development phase)

**Step 4 — Make the website more impressive**

We'll add:

- Clickable company detail view.
- Better visual distinction between similar companies.
- Highlighted matching text.
- Search suggestions.
- Recently searched companies.
- Improved mobile experience.
- Professional finishing touches.

One important thing: we'll also test the application against the actual dataset, not just the four examples above. FileSure's automated checks may try many different misspellings and duplicate-company combinations.

**Complete Step 3 and send me a screenshot of your search results.** We're getting closer to a proper production-quality application!

> Export note: Interactive layout shown as static text; dynamic content may be unavailable.

---

USER

done

---

ASSISTANT

Nice work, Samarth! 🔥 We've completed the first two major development stages.

Now let's make the application feel more like a real company intelligence platform rather than a simple search page.

# Step 4 — Company details panel

Currently, users can see company records in search results. But a CA or lawyer may want to inspect a company's information in more detail.

We'll add a **clickable company profile panel**.

When someone clicks a company, they should see:

- Company name and registration number.
- Current registration status.
- Previous company name, if available.
- State of registration.
- Incorporation date.
- Paid-up capital.
- A clear way to close the panel.

We'll use a modal instead of navigating to another page. It's faster and keeps the search results accessible.

## 4.1 Add selected-company state

Open `src/App.jsx`.

Find:

```jsx
const [error, setError] = useState("");
```

Immediately below it, add:

```jsx
const [selectedCompany, setSelectedCompany] = useState(null);
```

This stores the company currently being viewed.

## 4.2 Make company cards clickable

Find this section inside your results:

```jsx
<article className="company-card" key={item.company_number}>
```

Replace it with:

```jsx
<article
  className="company-card"
  key={item.company_number}
  role="button"
  tabIndex={0}
  onClick={() => setSelectedCompany(item)}
  onKeyDown={(event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedCompany(item);
    }
  }}
  aria-label={`View details for ${item.name}`}
>
```

Now clicking a company card will open its details.

## 4.3 Add the company details modal

In `App.jsx`, find the closing `</main>` tag.

Immediately BEFORE `</main>`, paste:

```jsx

{selectedCompany && (
  <div
    className="modal-overlay"
    onClick={() => setSelectedCompany(null)}
  >
    <div
      className="company-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-company-name"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="modal-header">
        <div className="modal-heading">
          <span className="company-symbol">
            <Building2 size={23} />
          </span>
          <div>
            <span className="modal-kicker">COMPANY PROFILE</span>
            <h2 id="modal-company-name">
              {selectedCompany.name}
            </h2>
          </div>
        </div>

        <button
          className="modal-close"
          onClick={() => setSelectedCompany(null)}
          aria-label="Close company profile"
        >
          <X size={20} />
        </button>
      </div>

      <div className="modal-status-row">
        <span className="modal-label">CURRENT STATUS</span>
        <span className={`status-badge ${getStatusClass(selectedCompany.status)}`}>
          <span className="badge-dot" />
          {selectedCompany.status}
        </span>
      </div>

      <div className="modal-section">
        <h3>Registration information</h3>

        <div className="modal-grid">
          <div className="modal-detail">
            <span>Company registration number</span>
            <strong>{selectedCompany.company_number}</strong>
          </div>

          <div className="modal-detail">
            <span>Registered state</span>
            <strong>{selectedCompany.state}</strong>
          </div>

          <div className="modal-detail">
            <span>Incorporation date</span>
            <strong>{selectedCompany.incorporated}</strong>
          </div>

          <div className="modal-detail">
            <span>Paid-up capital</span>
            <strong>
              {formatCapital(selectedCompany.paid_up_capital_inr)}
            </strong>
          </div>

          <div className="modal-detail full-width">
            <span>Previous registered name</span>
            <strong>
              {selectedCompany.old_name || "No previous name recorded"}
            </strong>
          </div>
        </div>
      </div>

      <div className="modal-footer">
        <ShieldCheck size={16} />
        <span>
          Information displayed from the provided fictional company dataset.
        </span>
      </div>
    </div>
  </div>
)}
```

Make sure this code is inside the main return, after the results section and before `</main>`.

## 4.4 Add modal styling

Open `src/App.css`.

Go to the very bottom and paste:

```css

/* Company profile modal */

.company-card {
  cursor: pointer;
}

.company-card:focus-visible {
  outline: 3px solid #75a9e8;
  outline-offset: 3px;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(12, 27, 45, 0.65);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.company-modal {
  background: #ffffff;
  width: 100%;
  max-width: 650px;
  max-height: 90vh;
  overflow-y: auto;
  border-radius: 16px;
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.25);
  padding: 28px;
  animation: modalEnter 0.2s ease-out;
}

@keyframes modalEnter {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 15px;
}

.modal-heading {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;
}

.modal-heading h2 {
  font-family: 'Manrope', sans-serif;
  font-size: 21px;
  line-height: 1.4;
  color: #20354d;
  margin: 5px 0 0;
}

.modal-kicker {
  font-size: 9px;
  letter-spacing: 1.5px;
  font-weight: 800;
  color: #4777b0;
}

.modal-close {
  border: 0;
  background: #f1f4f8;
  color: #52677f;
  width: 37px;
  height: 37px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
}

.modal-close:hover {
  background: #e5edf7;
}

.modal-status-row {
  margin-top: 25px;
  padding: 15px;
  border-radius: 9px;
  background: #f7f9fc;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.modal-label {
  font-size: 10px;
  font-weight: 800;
  color: #8491a1;
  letter-spacing: 1px;
}

.modal-section {
  margin-top: 25px;
}

.modal-section h3 {
  color: #263c54;
  font-size: 14px;
  margin: 0 0 15px;
}

.modal-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.modal-detail {
  padding: 15px;
  border: 1px solid #e9edf2;
  border-radius: 9px;
  min-width: 0;
}

.modal-detail span {
  display: block;
  color: #8995a4;
  font-size: 10px;
  margin-bottom: 8px;
}

.modal-detail strong {
  color: #304862;
  font-size: 12px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.modal-detail.full-width {
  grid-column: 1 / -1;
}

.modal-footer {
  margin-top: 23px;
  padding-top: 17px;
  border-top: 1px solid #edf0f4;
  display: flex;
  align-items: flex-start;
  gap: 9px;
  color: #8795a5;
  font-size: 10px;
  line-height: 1.6;
}

.modal-footer svg {
  flex-shrink: 0;
  color: #528c76;
}

@media (max-width: 520px) {
  .company-modal {
    padding: 20px;
    border-radius: 12px;
  }

  .modal-grid {
    grid-template-columns: 1fr;
  }

  .modal-detail.full-width {
    grid-column: auto;
  }

  .modal-heading h2 {
    font-size: 17px;
  }
}
```

## 4.5 Save and test

Press `Ctrl + S` and refresh your Chrome browser.

Try this:

1. Click any company card.
2. Check whether the company profile opens.
3. Verify its registration number and state.
4. Check the previous name field.
5. Click outside the modal to close it.
6. Open another company profile.

(Expected result)

Visual reference for the company profile panel.

# Step 5 — Improve the search experience

After the modal works, we'll add some finishing features:

- Search suggestions while typing.
- Recently searched companies.
- Better match highlighting.
- More useful duplicate-company comparisons.
- Keyboard shortcuts.
- Better mobile interactions.

We'll also test the search engine against the actual 600-company dataset.

**Your task now:** Complete Step 4 and send me a screenshot of an opened company profile.

If you get an error, send me the error or screenshot rather than randomly changing the code. We'll fix it together.

Remember, we have to leave enough time for deployment, GitHub, the genuine AI chat exports and your demonstration video before the deadline. 💪

> Export note: Interactive layout shown as static text; dynamic content may be unavailable.

---

USER

done

---

ASSISTANT

Amazing, Samarth! 🔥 Your company detail modal is now added.

Let's move to **Step 5 — Professional search experience and UI polish**.

This phase will make the application feel more interactive and convenient for CAs, lawyers and business owners.

We'll add:

1. Search suggestions.
2. Recently searched companies.
3. Keyboard shortcut `Ctrl + K` to focus the search box.
4. `Escape` to close the company profile.
5. Better result navigation.

# Step 5.1 — Add recent searches

Open `src/App.jsx`.

Find your existing state declarations:

```jsx
const [selectedCompany, setSelectedCompany] = useState(null);
```

Immediately below, add:

```jsx
const [recentSearches, setRecentSearches] = useState([]);
```

Now find the search input:

```jsx
<input
  type="text"
  value={query}
```

Add this property inside the input:

```jsx
onKeyDown={(event) => {
  if (event.key === "Enter" && query.trim()) {
    setRecentSearches((previous) =>
      [query.trim(), ...previous.filter(
        (item) => item.toLowerCase() !== query.trim().toLowerCase()
      )].slice(0, 5)
    );
  }
}}
```

This will remember the last five submitted searches during the current session.

# Step 5.2 — Display recent searches

Find this part in `App.jsx`:

```jsx
</div>

<div className="hero-note">
```

This is immediately after the closing `search-panel` div.

Between these two sections, insert:

```jsx

{recentSearches.length > 0 && (
  <div className="recent-searches">
    <span className="recent-label">RECENT SEARCHES</span>

    {recentSearches.map((search, index) => (
      <button
        key={`${search}-${index}`}
        className="recent-chip"
        onClick={() => setQuery(search)}
      >
        <Search size={12} />
        {search}
      </button>
    ))}

    <button
      className="clear-recent"
      onClick={() => setRecentSearches([])}
    >
      Clear history
    </button>
  </div>
)}
```

# Step 5.3 — Add keyboard shortcuts

Find your existing `useEffect` that loads the CSV.

After that complete `useEffect`, add another:

```jsx

useEffect(() => {
  const handleKeyboard = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      document.querySelector(".search-input-wrap input")?.focus();
    }

    if (event.key === "Escape") {
      setSelectedCompany(null);
    }
  };

  window.addEventListener("keydown", handleKeyboard);

  return () => {
    window.removeEventListener("keydown", handleKeyboard);
  };
}, []);
```

Now users can press:

- `Ctrl + K` to focus the search box.
- `Cmd + K` on Mac.
- `Escape` to close the company profile.

# Step 5.4 — Style the recent searches

Open `src/App.css`.

Go to the bottom and add:

```css

/* Recent search experience */

.recent-searches {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 15px;
}

.recent-label {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #b4c8df;
}

.recent-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border: 1px solid rgba(255,255,255,0.2);
  background: rgba(255,255,255,0.08);
  color: #e0ebf8;
  border-radius: 20px;
  padding: 7px 11px;
  font-size: 10px;
  cursor: pointer;
}

.recent-chip:hover {
  background: rgba(255,255,255,0.17);
}

.clear-recent {
  background: transparent;
  border: none;
  color: #b8cce4;
  font-size: 10px;
  cursor: pointer;
  text-decoration: underline;
}

@media (max-width: 520px) {
  .recent-searches {
    gap: 7px;
  }

  .recent-chip {
    max-width: 155px;
  }
}
```

# Step 5.5 — Test the new features

Save everything using `Ctrl + S` and refresh Chrome.

Test this sequence:

1. Search a company name.
2. Press Enter.
3. Search another company.
4. Check whether recent searches appear below the search bar.
5. Click an earlier search and see whether it runs again.
6. Press `Ctrl + K` and check whether the search input receives focus.
7. Open a company profile and press `Escape`.

**Expected recent-search appearance**

**RECENT SEARCHES**

ABC Technologies

Chandika Textiles

Mumbai Finance

Illustrative example of the new feature.

# What's next: Step 6 — Quality testing and final design

This is a very important stage because FileSure will use automated checks.

We'll focus on:

- Testing all 600 company records.
- Checking exact and misspelled searches.
- Verifying previous-name searches.
- Testing duplicate company names.
- Improving result ranking.
- Making the mobile design polished.
- Fixing any bugs discovered.

Then we'll move to GitHub and Vercel deployment.

**One thing I want you to do:** Send me a screenshot of your updated website, preferably with recent searches visible.

We're getting into the final stretch. Don't forget that your AI chat exports and demonstration video are mandatory submission items too!

> Export note: Interactive layout shown as static text; dynamic content may be unavailable.

---

USER

![image(3).webp](images/image-3.png)

[Attachment: image(3).webp](attachments/image(3).webp)

---

ASSISTANT

This looks **really good!** The recent searches are visible and working, and the overall design is clean and professional. The navy-blue hero section, white search panel, typography, and spacing give it a polished company-search platform feel.

A few things I notice:

- Recent searches are displayed correctly: `manthan`, `tcs`, `tata motors`.
- State and status filters are visible.
- The page clearly communicates that it searches 600 company records.
- The layout looks balanced on a desktop screen.

## Next: test the actual search functionality

Before adding more features, let's make sure the core requirements work properly.

Please test these one by one:

1. Search `tcs` — check whether relevant company results appear.
2. Search a company using its **old name**.
3. Search a company using its **CIN/company number**.
4. Search with a small spelling mistake, such as `tata moters`.
5. Select one state from the filter.
6. Select one company status.
7. Search for `xyznotacompany` — check the no-results message.
8. Click a company card — check whether the details modal opens and closes.

**Send me a screenshot of the search results after searching `tcs`.** Then we'll review the results and improve anything that needs fixing before deployment.

One important thing: keep your AI conversation history intact. The assignment requires the actual AI chats, not summaries, as part of the submission.

---

USER

done

---

ASSISTANT

Great! Now let's verify the most important part before deployment.

**Please send me a screenshot of your website after searching `tcs`.** I want to check whether the results show the correct company names, registration numbers, status, and other details.

If any of the 8 tests failed, tell me which test number failed too. Then we'll fix the issues and move on to GitHub and live deployment.

---

