import { useState } from "react";

interface Option {
  icon?: string;
  label: string;
  subLabel?: string;
  value: string;
}

const Select = ({ options }: { options: Option[] }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(options[0].value);
  return (
    <div>
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center gap-2 px-2.5 py-1.5 bg-secondary border border-border rounded hover:border-muted-foreground/50 transition-colors text-[11px]"
      >
        {options.find((a) => a.value === selectedValue)?.icon && (
          <img
            src={options.find((a) => a.value === selectedValue)?.icon}
            className="w-5 h-5 rounded-full flex-shrink-0"
          />
        )}
        <div className="text-left flex-1 min-w-0">
          <div className="font-semibold">
            {options.find((a) => a.value === selectedValue)?.label}
          </div>
          <div className="text-[10px] text-muted-foreground truncate">
            {options.find((a) => a.value === selectedValue)?.subLabel}
          </div>
        </div>
        <svg
          className={`w-2.5 h-2.5 transition-transform duration-300 flex-shrink-0 ${
            dropdownOpen ? "rotate-180" : ""
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {dropdownOpen && (
        <div className="absolute top-full left-0 mt-2 w-full bg-card border border-border rounded-lg shadow-lg z-[100] animate-fade-in origin-top">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                setSelectedValue(option.value);
                setDropdownOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2 hover:bg-primary/50 transition-colors text-[11px] first:rounded-t-lg last:rounded-b-lg ${
                selectedValue === option.value ? "bg-primary/50" : ""
              }`}
            >
              {option.icon && (
                <img
                  src={option.icon}
                  alt={option.value}
                  className="w-5 h-5 rounded-full"
                />
              )}
              <div className="text-left">
                <div className="font-semibold">{option.value}</div>
                <div className="text-[10px] text-muted-foreground">
                  {option.subLabel}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Select;
