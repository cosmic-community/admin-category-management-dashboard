'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

interface DropdownOption {
  value: string;
  label: string;
  icon?: React.ComponentType<any>;
}

interface ModernDropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: React.ComponentType<any>;
  error?: boolean;
  showIcons?: boolean;
}

export default function ModernDropdown({
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  icon: Icon,
  error = false,
  showIcons = false,
}: ModernDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(option => option.value === value);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative w-full">
      {/* Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-full flex items-center justify-between px-3 py-2 text-sm bg-background border rounded-lg
          transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0
          ${error 
            ? 'border-danger-500 focus:border-danger-500 focus:ring-danger-500/20' 
            : 'border-border focus:border-primary-500 focus:ring-primary-500/20'
          }
          ${isOpen ? 'ring-2 ring-primary-500/20' : ''}
          hover:border-secondary-300
        `}
        whileTap={{ scale: 0.995 }}
      >
        <div className="flex items-center space-x-2">
          {Icon && <Icon className="w-4 h-4 text-secondary-500" />}
          {showIcons && selectedOption?.icon && (
            <selectedOption.icon className="w-4 h-4 text-secondary-600" />
          )}
          <span className={selectedOption ? 'text-secondary-900' : 'text-secondary-500'}>
            {selectedOption?.label || placeholder}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-secondary-500" />
        </motion.div>
      </motion.button>

      {/* Dropdown Options */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 w-full mt-2 bg-background border border-border rounded-lg shadow-xl max-h-60 overflow-y-auto"
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              
              return (
                <motion.button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className={`
                    w-full flex items-center justify-between px-3 py-2.5 text-sm text-left
                    transition-colors duration-150 first:rounded-t-lg last:rounded-b-lg
                    ${isSelected 
                      ? 'bg-primary-50 text-primary-700' 
                      : 'text-secondary-700 hover:bg-secondary-50'
                    }
                  `}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.02 }}
                  whileHover={{ x: 2 }}
                >
                  <div className="flex items-center space-x-2">
                    {showIcons && option.icon && (
                      <option.icon className={`w-4 h-4 ${
                        isSelected ? 'text-primary-600' : 'text-secondary-500'
                      }`} />
                    )}
                    <span>{option.label}</span>
                  </div>
                  
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Check className="w-4 h-4 text-primary-600" />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}