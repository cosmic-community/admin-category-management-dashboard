'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Edit, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { getIconComponent } from '@/lib/icons';
import type { Category, PaginationState } from '@/types';

interface CategoryTableProps {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
  isLoading?: boolean;
  pagination: PaginationState;
  onPageChange: (page: number) => void;
}

export default function CategoryTable({ 
  categories, 
  onEdit, 
  onDelete, 
  isLoading,
  pagination,
  onPageChange 
}: CategoryTableProps) {
  const totalPages = Math.ceil(pagination.total / pagination.limit);
  
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (categories.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="table">
          <thead className="table-header">
            <tr>
              <th className="table-header-cell">Icon</th>
              <th className="table-header-cell">Name</th>
              <th className="table-header-cell">Description</th>
              <th className="table-header-cell">Type</th>
              <th className="table-header-cell">Actions</th>
            </tr>
          </thead>
          <tbody className="table-body">
            <AnimatePresence mode="wait">
              {categories.map((category, index) => (
                <CategoryRow
                  key={category.id}
                  category={category}
                  index={index}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          pagination={pagination}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
}

function CategoryRow({ 
  category, 
  index, 
  onEdit, 
  onDelete 
}: {
  category: Category;
  index: number;
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
}) {
  const IconComponent = getIconComponent(category.metadata?.icon_name || 'Star');

  return (
    <motion.tr
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ delay: index * 0.05 }}
      className="hover:bg-surface transition-colors duration-150"
    >
      <td className="table-cell">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-50 text-primary-600">
          <IconComponent className="w-4 h-4" />
        </div>
      </td>
      <td className="table-cell">
        <div className="font-medium text-secondary-900">
          {category.metadata?.name || category.title}
        </div>
      </td>
      <td className="table-cell">
        <div className="text-secondary-600 max-w-xs truncate">
          {category.metadata?.description || 'No description'}
        </div>
      </td>
      <td className="table-cell">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          category.metadata?.type === 'Service'
            ? 'bg-success-100 text-success-800'
            : 'bg-primary-100 text-primary-800'
        }`}>
          {category.metadata?.type}
        </span>
      </td>
      <td className="table-cell">
        <div className="flex items-center space-x-2">
          <motion.button
            onClick={() => onEdit(category)}
            className="p-1.5 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors duration-150"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Edit className="w-4 h-4" />
          </motion.button>
          <motion.button
            onClick={() => onDelete(category)}
            className="p-1.5 text-secondary-500 hover:text-danger-600 hover:bg-danger-50 rounded-lg transition-colors duration-150"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Trash2 className="w-4 h-4" />
          </motion.button>
        </div>
      </td>
    </motion.tr>
  );
}

function LoadingSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="overflow-x-auto">
        <table className="table">
          <thead className="table-header">
            <tr>
              <th className="table-header-cell">Icon</th>
              <th className="table-header-cell">Name</th>
              <th className="table-header-cell">Description</th>
              <th className="table-header-cell">Type</th>
              <th className="table-header-cell">Actions</th>
            </tr>
          </thead>
          <tbody className="table-body">
            {Array.from({ length: 5 }).map((_, i) => (
              <tr key={i}>
                <td className="table-cell">
                  <div className="w-8 h-8 bg-secondary-200 rounded-lg"></div>
                </td>
                <td className="table-cell">
                  <div className="h-4 bg-secondary-200 rounded w-24"></div>
                </td>
                <td className="table-cell">
                  <div className="h-4 bg-secondary-200 rounded w-40"></div>
                </td>
                <td className="table-cell">
                  <div className="h-6 bg-secondary-200 rounded-full w-16"></div>
                </td>
                <td className="table-cell">
                  <div className="flex space-x-2">
                    <div className="w-6 h-6 bg-secondary-200 rounded"></div>
                    <div className="w-6 h-6 bg-secondary-200 rounded"></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-12"
    >
      <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-secondary-900 mb-2">No categories found</h3>
      <p className="text-secondary-500 mb-6">
        Get started by creating your first category or adjust your search filters.
      </p>
    </motion.div>
  );
}

function Pagination({ 
  pagination, 
  totalPages, 
  onPageChange 
}: {
  pagination: PaginationState;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  const startItem = (pagination.page - 1) * pagination.limit + 1;
  const endItem = Math.min(pagination.page * pagination.limit, pagination.total);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-6 py-4 border-t border-border bg-surface/50"
    >
      <div className="flex items-center justify-between">
        <div className="text-sm text-secondary-600">
          Showing {startItem} to {endItem} of {pagination.total} results
        </div>
        
        <div className="flex items-center space-x-2">
          <motion.button
            onClick={() => onPageChange(pagination.page - 1)}
            disabled={pagination.page === 1}
            className="p-2 text-secondary-500 hover:text-secondary-700 hover:bg-secondary-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="w-4 h-4" />
          </motion.button>
          
          {/* Page Numbers */}
          <div className="flex items-center space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (pagination.page <= 3) {
                pageNum = i + 1;
              } else if (pagination.page >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = pagination.page - 2 + i;
              }
              
              return (
                <motion.button
                  key={pageNum}
                  onClick={() => onPageChange(pageNum)}
                  className={`px-3 py-1.5 text-sm rounded-lg transition-colors duration-150 ${
                    pagination.page === pageNum
                      ? 'bg-primary-500 text-white'
                      : 'text-secondary-600 hover:bg-secondary-100'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {pageNum}
                </motion.button>
              );
            })}
          </div>
          
          <motion.button
            onClick={() => onPageChange(pagination.page + 1)}
            disabled={pagination.page === totalPages}
            className="p-2 text-secondary-500 hover:text-secondary-700 hover:bg-secondary-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}