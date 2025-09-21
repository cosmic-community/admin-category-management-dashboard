# Admin Category Management Dashboard

![Category Management Dashboard](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=300&fit=crop&auto=format)

A modern, fully-featured Category Management Dashboard built for administrators to efficiently manage service and product categories with advanced filtering, search, and smooth animations.

## ✨ Features

- **Dynamic Category Management** - Full CRUD operations for categories
- **Advanced Filtering** - Filter by Service/Product type with real-time updates
- **Smart Search** - Search categories by name with instant results
- **Interactive Modals** - Smooth Framer Motion animations for forms
- **Icon Management** - Dynamic icon selection from Lucide React library
- **Responsive Design** - Optimized for desktop and mobile devices
- **Data Validation** - Comprehensive form validation with error handling
- **Toast Notifications** - Elegant success/error feedback
- **Pagination** - Smooth animated pagination controls
- **Empty States** - Beautiful empty state animations

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68cfc94fd7c81076a7d6c029&clone_repository=68cfcb4ed7c81076a7d6c035)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Full Prompt for Admin Category Management (MERN + TailwindCSS + Framer Motion)
Build a Category Management Page for Admin Dashboard using MERN stack, styled with TailwindCSS, and animated with Framer Motion.
Frontend (React + TailwindCSS + Framer Motion)
1. Category Form (Add / Update)
   * Fields:
      * Name (string, required)
      * Small Description (string, optional)
      * Type (dropdown: Service / Product, required)
      * Icon (dropdown from lucide-react or react-icons, required → save only icon name string in DB).
   * Features:
      * Open inside a modal with Framer Motion animations.
      Validation: Name, Type, and Icon required.
      **Update mode → pre-fill fields with existing data.
2. Category List View
   * Display all categories in a responsive table/grid.
   * Columns:
      * Name
      * Description
      * Type (Service / Product)
      * Icon (render dynamically from library using saved icon name)
      * Actions: Edit / Delete
   * Features:
      * Search by name
      * Filter by type (Service / Product)
      * Pagination with smooth animated transitions.
      * Empty state message with animation if no categories found.
3. Actions
   *Add Category → Opens modal form.
   *Edit Category → Opens modal with pre-filled values.
   *Delete Category →
      * Show a confirmation modal (Framer Motion).
      * If confirmed, call delete API → update UI with smooth row exit animation.
4. UI/UX Enhancements
   * Clean and modern TailwindCSS design.
   *Responsive (works on mobile + desktop).
   *Framer Motion animations** for:
      * Modal open/close
      * Table row addition/removal
      * Toasts for success/error messages.
5.
Delete Flow
User clicks Delete button in category row.
Show Framer Motion confirmation modal:
Message: "Are you sure you want you want to delete this category?"
Buttons: Yes (Delete) / Cancel
On confirm → call DELETE /api/categories/:id.
On success →
Animate row removal with Framer Motion.
Show success toast.
use given image color pallate only . for dropdown use modern dropdown instead of normal. proper responsive for mobile and laptop. proper validation also . make it modern page for me. and proper color pallate use here"

### Code Generation Prompt

> "Full Prompt for Admin Category Management (MERN + TailwindCSS + Framer Motion)
Build a Category Management Page for Admin Dashboard using MERN stack, styled with TailwindCSS, and animated with Framer Motion.
Frontend (React + TailwindCSS + Framer Motion)
1. Category Form (Add / Update)
   * Fields:
      * Name (string, required)
      * Small Description (string, optional)
      * Type (dropdown: Service / Product, required)
      * Icon (dropdown from lucide-react or react-icons, required → save only icon name string in DB).
   * Features:
      * Open inside a modal with Framer Motion animations.
      Validation: Name, Type, and Icon required.
      **Update mode → pre-fill fields with existing data.
2. Category List View
   * Display all categories in a responsive table/grid.
   * Columns:
      * Name
      * Description
      * Type (Service / Product)
      * Icon (render dynamically from library using saved icon name)
      * Actions: Edit / Delete
   * Features:
      * Search by name
      * Filter by type (Service / Product)
      * Pagination with smooth animated transitions.
      * Empty state message with animation if no categories found.
3. Actions
   *Add Category → Opens modal form.
   *Edit Category → Opens modal with pre-filled values.
   *Delete Category →
      * Show a confirmation modal (Framer Motion).
      * If confirmed, call delete API → update UI with smooth row exit animation.
4. UI/UX Enhancements
   * Clean and modern TailwindCSS design.
   *Responsive (works on mobile + desktop).
   *Framer Motion animations** for:
      * Modal open/close
      * Table row addition/removal
      * Toasts for success/error messages.
5.
Delete Flow
User clicks Delete button in category row.
Show Framer Motion confirmation modal:
Message: "Are you sure you want you want to delete this category?"
Buttons: Yes (Delete) / Cancel
On confirm → call DELETE /api/categories/:id.
On success →
Animate row removal with Framer Motion.
Show success toast.
use given image color pallate only . for dropdown use modern dropdown instead of normal. proper responsive for mobile and laptop. proper validation also . make it modern page for me. and proper color pallate use here"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🚀 Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Modern icon library
- **Cosmic CMS** - Headless CMS for content management
- **React Hook Form** - Form validation and management

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- Bun (recommended) or npm
- Cosmic account and bucket

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd admin-category-management
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```

4. **Run the development server**
   ```bash
   bun run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 Cosmic SDK Examples

```typescript
// Fetch all categories
const { objects: categories } = await cosmic.objects
  .find({
    type: 'categories'
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1);

// Create new category
const newCategory = await cosmic.objects.insertOne({
  type: 'categories',
  title: 'Web Development',
  metadata: {
    name: 'Web Development',
    description: 'Professional web development services',
    type: 'Service',
    icon_name: 'Code'
  }
});

// Update category
await cosmic.objects.updateOne(categoryId, {
  metadata: {
    name: 'Updated Category Name',
    type: 'Product'
  }
});

// Delete category
await cosmic.objects.deleteOne(categoryId);
```

## 🎨 Cosmic CMS Integration

This application integrates with your Cosmic CMS Categories content model:

### Content Model Structure
```typescript
interface Category {
  id: string;
  title: string;
  slug: string;
  metadata: {
    name: string;           // Category name (required)
    description?: string;   // Short description (optional)
    type: 'Service' | 'Product';  // Category type (required)
    icon_name: string;      // Icon name from Lucide React (required)
  };
}
```

### Metafields Configuration
- **Name** (text, required): Category display name
- **Description** (textarea, optional): Brief category description  
- **Type** (select-dropdown, required): Service or Product
- **Icon Name** (text, required): Icon identifier for dynamic rendering

## 🚀 Deployment Options

### Vercel (Recommended)
```bash
# Deploy to Vercel
bun run build
vercel --prod
```

### Netlify
```bash
# Build for production
bun run build
# Deploy the out folder to Netlify
```

### Environment Variables for Production
Set these in your hosting platform:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY` 
- `COSMIC_WRITE_KEY`

<!-- README_END -->