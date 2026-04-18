// Filters.jsx - DevPulse Redesigned
import { Search, Filter, X } from "lucide-react";
import { useState } from "react";

const Filters = ({ fetchTickets, projectId, filters, handleFilterChange }) => {
  const [showFilters, setShowFilters] = useState(true);
  
  const statusOptions = [
    { value: "", label: "All Status", color: "text-text-muted" },
    { value: "todo", label: "To Do", color: "text-low" },
    { value: "in-progress", label: "In Progress", color: "text-medium" },
    { value: "done", label: "Done", color: "text-resolved" },
  ];

  const priorityOptions = [
    { value: "", label: "All Priority", color: "text-text-muted" },
    { value: "low", label: "Low", color: "text-low" },
    { value: "medium", label: "Medium", color: "text-medium" },
    { value: "high", label: "High", color: "text-high" },
    { value: "critical", label: "Critical", color: "text-critical" },
  ];

  const activeFilterCount = [filters.status, filters.priority].filter(Boolean).length;

  const clearFilters = () => {
    handleFilterChange("search", "");
    handleFilterChange("status", "");
    handleFilterChange("priority", "");
  };

  return (
    <div className="mb-6">
      {/* Filter Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-text-primary">Filters</h3>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 bg-primary text-white text-xs font-medium rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>
        
        {activeFilterCount > 0 && (
          <button
            onClick={clearFilters}
            className="text-sm text-text-muted hover:text-critical transition-colors flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Clear all
          </button>
        )}
      </div>

      {/* Filters Container */}
      <div className="bg-white rounded-lg border border-border p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* 🔍 Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            <input
              type="text"
              placeholder="Search tickets..."
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-bg-secondary border border-border rounded-lg 
                       text-text-primary placeholder:text-text-muted
                       focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                       transition-all duration-200"
            />
            {filters.search && (
              <button
                onClick={() => handleFilterChange("search", "")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Status Select */}
          <div className="relative">
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange("status", e.target.value)}
              className="w-full px-4 py-2.5 bg-bg-secondary border border-border rounded-lg
                       text-text-primary appearance-none cursor-pointer
                       focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                       transition-all duration-200"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {/* Custom Dropdown Arrow */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {/* Status Indicator Dot */}
            {filters.status && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            )}
          </div>

          {/* Priority Select */}
          <div className="relative">
            <select
              value={filters.priority}
              onChange={(e) => handleFilterChange("priority", e.target.value)}
              className="w-full px-4 py-2.5 bg-bg-secondary border border-border rounded-lg
                       text-text-primary appearance-none cursor-pointer
                       focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                       transition-all duration-200"
            >
              {priorityOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {/* Custom Dropdown Arrow */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {/* Priority Indicator Dot */}
            {filters.priority && (
              <div className={`absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full animate-pulse
                ${filters.priority === 'critical' ? 'bg-critical' : ''}
                ${filters.priority === 'high' ? 'bg-high' : ''}
                ${filters.priority === 'medium' ? 'bg-medium' : ''}
                ${filters.priority === 'low' ? 'bg-low' : ''}
              `}></div>
            )}
          </div>

        </div>

        {/* Active Filters Tags */}
        {(filters.status || filters.priority || filters.search) && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
            {filters.search && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm">
                <Search className="w-3 h-3" />
                <span>"{filters.search}"</span>
                <button
                  onClick={() => handleFilterChange("search", "")}
                  className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
            
            {filters.status && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-bg-secondary border border-border rounded-full text-sm text-text-primary">
                <span className="font-medium">Status:</span>
                <span>{statusOptions.find(o => o.value === filters.status)?.label}</span>
                <button
                  onClick={() => handleFilterChange("status", "")}
                  className="hover:bg-border rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
            
            {filters.priority && (
              <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm
                ${filters.priority === 'critical' ? 'bg-critical/10 text-critical border border-critical/20' : ''}
                ${filters.priority === 'high' ? 'bg-high/10 text-high border border-high/20' : ''}
                ${filters.priority === 'medium' ? 'bg-medium/10 text-medium border border-medium/20' : ''}
                ${filters.priority === 'low' ? 'bg-low/10 text-low border border-low/20' : ''}
              `}>
                <span className="font-medium">Priority:</span>
                <span>{priorityOptions.find(o => o.value === filters.priority)?.label}</span>
                <button
                  onClick={() => handleFilterChange("priority", "")}
                  className="hover:opacity-70 rounded-full p-0.5 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Filters;