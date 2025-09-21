'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import ModernDropdown from '@/components/ModernDropdown';
import { iconOptions } from '@/lib/icons';
import type { CategoryModalProps, CategoryFormData } from '@/types';

const categorySchema = z.object({
  name: z.string().min(1, 'Category name is required').max(100, 'Name must be less than 100 characters'),
  description: z.string().max(500, 'Description must be less than 500 characters').optional(),
  type: z.enum(['Service', 'Product'], { required_error: 'Category type is required' }),
  icon_name: z.string().min(1, 'Icon selection is required'),
});

export default function CategoryModal({ 
  isOpen, 
  onClose, 
  onSave, 
  category, 
  mode 
}: CategoryModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: '',
      description: '',
      type: 'Service',
      icon_name: 'Star',
    },
  });

  const watchedType = watch('type');
  const watchedIcon = watch('icon_name');

  // Populate form when editing
  useEffect(() => {
    if (mode === 'edit' && category) {
      setValue('name', category.metadata?.name || '');
      setValue('description', category.metadata?.description || '');
      setValue('type', category.metadata?.type || 'Service');
      setValue('icon_name', category.metadata?.icon_name || 'Star');
    } else if (mode === 'create') {
      reset({
        name: '',
        description: '',
        type: 'Service',
        icon_name: 'Star',
      });
    }
  }, [mode, category, setValue, reset]);

  const onSubmit = async (data: CategoryFormData) => {
    setIsSubmitting(true);
    try {
      await onSave(data);
    } catch (error) {
      console.error('Error saving category:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const typeOptions = [
    { value: 'Service', label: 'Service' },
    { value: 'Product', label: 'Product' },
  ];

  const iconOptionsList = iconOptions.map(icon => ({
    value: icon.name,
    label: icon.label,
    icon: icon.component,
  }));

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black bg-opacity-50"
        />

        {/* Modal */}
        <div className="flex min-h-screen items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-md bg-background rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-lg font-semibold text-secondary-900">
                {mode === 'create' ? 'Create New Category' : 'Edit Category'}
              </h2>
              <motion.button
                onClick={handleClose}
                className="p-2 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-100 rounded-lg transition-colors duration-150"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="label">
                  Category Name *
                </label>
                <input
                  id="name"
                  type="text"
                  {...register('name')}
                  className={`input ${errors.name ? 'border-danger-500 focus:border-danger-500 focus:ring-danger-500/20' : ''}`}
                  placeholder="Enter category name"
                />
                {errors.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-danger-600"
                  >
                    {errors.name.message}
                  </motion.p>
                )}
              </div>

              {/* Description Field */}
              <div>
                <label htmlFor="description" className="label">
                  Description
                </label>
                <textarea
                  id="description"
                  rows={3}
                  {...register('description')}
                  className={`input resize-none ${errors.description ? 'border-danger-500 focus:border-danger-500 focus:ring-danger-500/20' : ''}`}
                  placeholder="Enter category description (optional)"
                />
                {errors.description && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-danger-600"
                  >
                    {errors.description.message}
                  </motion.p>
                )}
              </div>

              {/* Type Field */}
              <div>
                <label className="label">Category Type *</label>
                <ModernDropdown
                  options={typeOptions}
                  value={watchedType}
                  onChange={(value) => setValue('type', value as 'Service' | 'Product')}
                  placeholder="Select category type"
                  error={!!errors.type}
                />
                {errors.type && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-danger-600"
                  >
                    {errors.type.message}
                  </motion.p>
                )}
              </div>

              {/* Icon Field */}
              <div>
                <label className="label">Icon *</label>
                <ModernDropdown
                  options={iconOptionsList}
                  value={watchedIcon}
                  onChange={(value) => setValue('icon_name', value)}
                  placeholder="Select an icon"
                  error={!!errors.icon_name}
                  showIcons={true}
                />
                {errors.icon_name && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-danger-600"
                  >
                    {errors.icon_name.message}
                  </motion.p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-4">
                <motion.button
                  type="button"
                  onClick={handleClose}
                  className="btn-secondary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="submit"
                  className="btn-primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </div>
                  ) : (
                    mode === 'create' ? 'Create Category' : 'Update Category'
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}