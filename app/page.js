"use client";
import { useState } from "react";
import LeadTable from "../components/LeadTable";

export default function Home() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [limit, setLimit] = useState(50);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    noWebsite: true,
    hasPhone: false,
  });

  const fetchLeads = async () => {
    setLoading(true);

    const res = await fetch("/api/leads", {
      method: "POST",
      body: JSON.stringify({
        keyword,
        location,
        limit,
        filters,
      }),
    });

    const data = await res.json();
    setLeads(data.leads || []);
    setLoading(false);
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Smart Lead Generator</h1>

      {/* INPUTS */}
      <div className="flex gap-3 mb-5">
        <input
          placeholder="Keyword (clinic)"
          className="border p-2"
          onChange={(e) => setKeyword(e.target.value)}
        />

        <input
          placeholder="Location (Chennai)"
          className="border p-2"
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          type="number"
          min="1"
          max="100"
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          className="border p-2 w-28"
        />

        <button
          onClick={fetchLeads}
          className="bg-blue-500 text-white px-4 py-2"
        >
          {loading ? "Loading..." : "Get Leads"}
        </button>
      </div>

      {/* FILTERS */}
      <div className="mb-5">
        <label>
          <input
            type="checkbox"
            checked={filters.noWebsite}
            onChange={(e) =>
              setFilters({ ...filters, noWebsite: e.target.checked })
            }
          />
          No Website
        </label>

        <label className="ml-4">
          <input
            type="checkbox"
            checked={filters.hasPhone}
            onChange={(e) =>
              setFilters({ ...filters, hasPhone: e.target.checked })
            }
          />
          Has Phone
        </label>
      </div>

      <LeadTable leads={leads} />
    </div>
  );
}