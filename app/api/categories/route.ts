import { NextResponse } from 'next/server';
import { getCategories, createCategory } from '@/lib/cosmic';

export async function GET() {
  try {
    const categories = await getCategories();
    return NextResponse.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, type, icon_name } = body;

    // Validation
    if (!name || !type || !icon_name) {
      return NextResponse.json(
        { error: 'Name, type, and icon are required' },
        { status: 400 }
      );
    }

    if (!['Service', 'Product'].includes(type)) {
      return NextResponse.json(
        { error: 'Type must be either Service or Product' },
        { status: 400 }
      );
    }

    const category = await createCategory({
      name,
      description: description || '',
      type,
      icon_name,
    });

    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error('Error creating category:', error);
    return NextResponse.json(
      { error: 'Failed to create category' },
      { status: 500 }
    );
  }
}