// app/api/categories/[id]/route.ts
import { NextResponse } from 'next/server';
import { updateCategory, deleteCategory } from '@/lib/cosmic';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, description, type, icon_name } = body;

    // Validation
    if (type && !['Service', 'Product'].includes(type)) {
      return NextResponse.json(
        { error: 'Type must be either Service or Product' },
        { status: 400 }
      );
    }

    const updatedCategory = await updateCategory(id, {
      name,
      description,
      type,
      icon_name,
    });

    return NextResponse.json(updatedCategory);
  } catch (error) {
    console.error('Error updating category:', error);
    return NextResponse.json(
      { error: 'Failed to update category' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteCategory(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting category:', error);
    return NextResponse.json(
      { error: 'Failed to delete category' },
      { status: 500 }
    );
  }
}