import { createBucketClient } from '@cosmicjs/sdk';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
});

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all categories with proper error handling
export async function getCategories() {
  try {
    const response = await cosmic.objects
      .find({ type: 'categories' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    console.error('Error fetching categories:', error);
    throw new Error('Failed to fetch categories');
  }
}

// Create a new category
export async function createCategory(data: {
  name: string;
  description?: string;
  type: 'Service' | 'Product';
  icon_name: string;
}) {
  try {
    const response = await cosmic.objects.insertOne({
      type: 'categories',
      title: data.name,
      metadata: {
        name: data.name,
        description: data.description || '',
        type: data.type,
        icon_name: data.icon_name,
      },
    });
    
    return response.object;
  } catch (error) {
    console.error('Error creating category:', error);
    throw new Error('Failed to create category');
  }
}

// Update an existing category
export async function updateCategory(
  id: string,
  data: {
    name?: string;
    description?: string;
    type?: 'Service' | 'Product';
    icon_name?: string;
  }
) {
  try {
    const updateData: any = {};
    
    if (data.name) {
      updateData.title = data.name;
    }
    
    const metadata: any = {};
    if (data.name !== undefined) metadata.name = data.name;
    if (data.description !== undefined) metadata.description = data.description;
    if (data.type !== undefined) metadata.type = data.type;
    if (data.icon_name !== undefined) metadata.icon_name = data.icon_name;
    
    if (Object.keys(metadata).length > 0) {
      updateData.metadata = metadata;
    }
    
    const response = await cosmic.objects.updateOne(id, updateData);
    return response.object;
  } catch (error) {
    console.error('Error updating category:', error);
    throw new Error('Failed to update category');
  }
}

// Delete a category
export async function deleteCategory(id: string) {
  try {
    await cosmic.objects.deleteOne(id);
    return true;
  } catch (error) {
    console.error('Error deleting category:', error);
    throw new Error('Failed to delete category');
  }
}