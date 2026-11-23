import { prisma } from './prisma';
import { ContentStatus } from '@prisma/client';

export async function getPublishedBlogPosts(options?: {
  categoryId?: string;
  tag?: string;
  search?: string;
  limit?: number;
}) {
  try {
    const where: any = {
      status: ContentStatus.PUBLISHED,
    };

    if (options?.categoryId && options.categoryId !== 'All') {
      where.categoryName = options.categoryId;
    }

    if (options?.tag) {
      where.tags = { has: options.tag };
    }

    if (options?.search) {
      where.OR = [
        { title: { contains: options.search, mode: 'insensitive' } },
        { excerpt: { contains: options.search, mode: 'insensitive' } },
        { content: { contains: options.search, mode: 'insensitive' } },
      ];
    }

    const posts = await prisma.blogPost.findMany({
      where,
      orderBy: [
        { isFeatured: 'desc' },
        { displayOrder: 'asc' },
        { publishDate: 'desc' },
      ],
      take: options?.limit,
    });

    return posts;
  } catch (error) {
    console.error('Failed to fetch blog posts:', error);
    return [];
  }
}

export async function getBlogPostBySlug(slug: string) {
  try {
    const post = await prisma.blogPost.findUnique({
      where: { slug },
      include: { category: true },
    });
    return post;
  } catch (error) {
    console.error(`Failed to fetch blog post ${slug}:`, error);
    return null;
  }
}

export async function getBlogCategories() {
  try {
    const categories = await prisma.blogCategory.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    return categories;
  } catch (error) {
    console.error('Failed to fetch blog categories:', error);
    return [];
  }
}

export async function getPublishedCaseStudies() {
  try {
    const studies = await prisma.caseStudy.findMany({
      where: { status: ContentStatus.PUBLISHED },
      orderBy: [{ isFeatured: 'desc' }, { displayOrder: 'asc' }, { createdAt: 'desc' }],
    });
    return studies;
  } catch (error) {
    console.error('Failed to fetch case studies:', error);
    return [];
  }
}

export async function getCaseStudyBySlug(slug: string) {
  try {
    const study = await prisma.caseStudy.findUnique({
      where: { slug },
    });
    return study;
  } catch (error) {
    console.error(`Failed to fetch case study ${slug}:`, error);
    return null;
  }
}

export async function getGalleryItems() {
  try {
    const items = await prisma.galleryItem.findMany({
      where: { enable: true },
      orderBy: { displayOrder: 'asc' },
    });
    return items;
  } catch (error) {
    console.error('Failed to fetch gallery items:', error);
    return [];
  }
}

export async function getLifeAtInkitEvents() {
  try {
    const events = await prisma.lifeAtInkit.findMany({
      where: { enable: true },
      orderBy: { eventDateTime: 'desc' },
    });
    return events;
  } catch (error) {
    console.error('Failed to fetch life at inkit events:', error);
    return [];
  }
}

export async function getServices() {
  try {
    const services = await prisma.serviceItem.findMany({
      where: { status: ContentStatus.PUBLISHED },
      orderBy: { displayOrder: 'asc' },
    });
    return services;
  } catch (error) {
    console.error('Failed to fetch services:', error);
    return [];
  }
}
