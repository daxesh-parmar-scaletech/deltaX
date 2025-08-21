import React from 'react';
import { Search, Filter, SortAsc } from 'lucide-react';
import { Input } from './Input';
import { Button } from './Button';

interface FilterSortProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  sortOptions?: Array<{ label: string; value: string }>;
  selectedSort?: string;
  onSortChange?: (value: string) => void;
  filterOptions?: Array<{ label: string; value: string }>;
  selectedFilter?: string;
  onFilterChange?: (value: string) => void;
  onReset?: () => void;
}

export const FilterSort: React.FC<FilterSortProps> = ({
  searchValue,
  onSearchChange,
  sortOptions,
  selectedSort,
  onSortChange,
  filterOptions,
  selectedFilter,
  onFilterChange,
  onReset
}) => {
  return (
    <div className="bg-white p-4 border-b border-gray-200">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="w-full sm:w-96">
          <Input
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            icon={<Search className="h-4 w-4 text-gray-400" />}
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {filterOptions && (
            <select
              value={selectedFilter || ''}
              onChange={(e) => onFilterChange?.(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              {filterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
          
          {sortOptions && (
            <select
              value={selectedSort || ''}
              onChange={(e) => onSortChange?.(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Sort by</option>
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
          
          {onReset && (
            <Button variant="outline" size="sm" onClick={onReset}>
              Reset
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};