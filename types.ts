// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Category interface with properly typed metadata
export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name: string;
    description?: string;
    type: CategoryType;
    icon_name: string;
  };
}

// Type literals matching the content model exactly
export type CategoryType = 'Service' | 'Product';

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Form data types
export interface CategoryFormData {
  name: string;
  description: string;
  type: CategoryType;
  icon_name: string;
}

// Component prop types
export interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (category: CategoryFormData) => Promise<void>;
  category?: Category;
  mode: 'create' | 'edit';
}

export interface CategoryTableProps {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
  isLoading?: boolean;
}

export interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'warning';
  isVisible: boolean;
  onClose: () => void;
}

// Pagination types
export interface PaginationState {
  page: number;
  limit: number;
  total: number;
}

// Filter and search types
export interface FilterState {
  search: string;
  type: CategoryType | 'all';
}

// Icon options for dropdown
export interface IconOption {
  name: string;
  label: string;
  component: React.ComponentType<any>;
}

// Type guards
export function isCategory(obj: CosmicObject): obj is Category {
  return obj.type === 'categories';
}

// Utility types
export type CreateCategoryData = Omit<Category, 'id' | 'created_at' | 'modified_at' | 'slug'>;
export type UpdateCategoryData = Partial<Pick<Category, 'metadata'>>;