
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
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);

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
  useEffect(() => {
  const handleKeyboard = (event) => {
    if (
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === "k"
    ) {
      event.preventDefault();
      document.querySelector(".search-input-wrap input")?.focus();
    }

    if (
      event.key === "Escape" &&
      selectedCompany
    ) {
      setSelectedCompany(null);
    }
  };

  window.addEventListener("keydown", handleKeyboard);

  return () => {
    window.removeEventListener("keydown", handleKeyboard);
  };
}, [selectedCompany]);

  const states = useMemo(
    () => [...new Set(companies.map((company) => company.state).filter(Boolean))].sort(),
    [companies]
  );

  const statuses = useMemo(
    () => [...new Set(companies.map((company) => company.status).filter(Boolean))].sort(),
    [companies]
  );

  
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
                  onKeyDown={(event) => {
  if (event.key === "Enter" && query.trim()) {
    const search = query.trim();

    setRecentSearches((previous) =>
      [
        search,
        ...previous.filter(
          (item) => item.toLowerCase() !== search.toLowerCase()
        ),
      ].slice(0, 5)
    );
  }
}}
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

{recentSearches.length > 0 && (
  <div className="recent-searches">
    <span className="recent-label">RECENT SEARCHES</span>

    {recentSearches.map((search, index) => (
      <button
        key={`${search}-${index}`}
        className="recent-chip"
        onClick={() => {
        setQuery(search);
        }}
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
