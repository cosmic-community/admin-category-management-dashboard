'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter } from 'lucide-react';
import CategoryTable from '@/components/CategoryTable';
import CategoryModal from '@/components/CategoryModal';
import DeleteConfirmModal from '@/components/DeleteConfirmModal';
import Toast from '@/components/Toast';
import ModernDropdown from '@/components/ModernDropdown';
import type { Category, CategoryFormData, CategoryType, FilterState, PaginationState } from '@/types';

export default function AdminDashboard() {
  // State management
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | undefined>();
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  
  // Filter and search state
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    type: 'all',
  });
  
  // Pagination state
  const [pagination, setPagination] = useState<PaginationState>({
    page: 1,
    limit: 10,
    total: 0,
  });
  
  // Toast state
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'warning';
    isVisible: boolean;
  }>({
    message: '',
    type: 'success',
    isVisible: false,
  });

  // Fetch categories
  const fetchCategories = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/categories');
      if (!response.ok) {
        throw new Error('Failed to fetch categories');
      }
      const data = await response.json();
      setCategories(data);
      setPagination(prev => ({ ...prev, total: data.length }));
    } catch (error) {
      showToast('Failed to fetch categories', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Filter and paginate categories
  const filteredAndPaginatedCategories = useMemo(() => {
    let filtered = categories.filter(category => {
      const matchesSearch = category.metadata?.name
        ?.toLowerCase()
        .includes(filters.search.toLowerCase()) || false;
      const matchesType = filters.type === 'all' || category.metadata?.type === filters.type;
      return matchesSearch && matchesType;
    });

    const startIndex = (pagination.page - 1) * pagination.limit;
    const endIndex = startIndex + pagination.limit;
    
    return {
      categories: filtered.slice(startIndex, endIndex),
      total: filtered.length,
    };
  }, [categories, filters, pagination.page, pagination.limit]);

  // Update pagination total when filters change
  useEffect(() => {
    setPagination(prev => ({ 
      ...prev, 
      total: filteredAndPaginatedCategories.total,
      page: 1 // Reset to first page when filters change
    }));
  }, [filters, filteredAndPaginatedCategories.total]);

  // Load categories on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
    setToast({ message, type, isVisible: true });
  };

  // Handle category creation/update
  const handleSaveCategory = async (formData: CategoryFormData) => {
    try {
      const url = modalMode === 'create' 
        ? '/api/categories' 
        : `/api/categories/${selectedCategory?.id}`;
      
      const method = modalMode === 'create' ? 'POST' : 'PUT';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Failed to ${modalMode} category`);
      }

      await fetchCategories();
      setIsModalOpen(false);
      setSelectedCategory(undefined);
      showToast(
        modalMode === 'create' 
          ? 'Category created successfully!' 
          : 'Category updated successfully!',
        'success'
      );
    } catch (error) {
      showToast(
        modalMode === 'create' 
          ? 'Failed to create category' 
          : 'Failed to update category',
        'error'
      );
    }
  };

  // Handle category deletion
  const handleDeleteCategory = async () => {
    if (!selectedCategory) return;

    try {
      const response = await fetch(`/api/categories/${selectedCategory.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete category');
      }

      await fetchCategories();
      setIsDeleteModalOpen(false);
      setSelectedCategory(undefined);
      showToast('Category deleted successfully!', 'success');
    } catch (error) {
      showToast('Failed to delete category', 'error');
    }
  };

  // Modal handlers
  const handleCreateCategory = () => {
    setModalMode('create');
    setSelectedCategory(undefined);
    setIsModalOpen(true);
  };

  const handleEditCategory = (category: Category) => {
    setModalMode('edit');
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (category: Category) => {
    setSelectedCategory(category);
    setIsDeleteModalOpen(true);
  };

  // Filter type options
  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'Service', label: 'Service' },
    { value: 'Product', label: 'Product' },
  ];

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div>
                <h1 className="text-2xl font-bold text-secondary-900">
                  Category Management
                </h1>
                <p className="text-sm text-secondary-600 mt-1">
                  Manage your service and product categories
                </p>
              </div>
              
              <motion.button
                onClick={handleCreateCategory}
                className="btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Category
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search categories..."
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="input pl-10"
                />
              </div>

              {/* Type Filter */}
              <div className="w-full sm:w-48">
                <ModernDropdown
                  options={typeOptions}
                  value={filters.type}
                  onChange={(value) => setFilters(prev => ({ 
                    ...prev, 
                    type: value as CategoryType | 'all' 
                  }))}
                  placeholder="Filter by type"
                  icon={Filter}
                />
              </div>
            </div>

            {/* Results Count */}
            <div className="text-sm text-secondary-600">
              {filteredAndPaginatedCategories.total} of {categories.length} categories
            </div>
          </div>
        </motion.div>

        {/* Category Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <CategoryTable
            categories={filteredAndPaginatedCategories.categories}
            onEdit={handleEditCategory}
            onDelete={handleDeleteClick}
            isLoading={isLoading}
            pagination={pagination}
            onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
          />
        </motion.div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {isModalOpen && (
          <CategoryModal
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              setSelectedCategory(undefined);
            }}
            onSave={handleSaveCategory}
            category={selectedCategory}
            mode={modalMode}
          />
        )}

        {isDeleteModalOpen && selectedCategory && (
          <DeleteConfirmModal
            isOpen={isDeleteModalOpen}
            onClose={() => {
              setIsDeleteModalOpen(false);
              setSelectedCategory(undefined);
            }}
            onConfirm={handleDeleteCategory}
            categoryName={selectedCategory.metadata?.name || selectedCategory.title}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
      />
    </div>
  );
}