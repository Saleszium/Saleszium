import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getAllBlogPosts } from "@/lib/blogData";
import BlogDetail from "@/components/Pages/Blogs/BlogDetail";

interface BlogPostPageProps {
    params: {
        slug: string;
    };
}

// Generate static params for all blog posts
export async function generateStaticParams() {
    const posts = getAllBlogPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

// Generate metadata for each blog post
export async function generateMetadata({
    params,
}: BlogPostPageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) {
        return {
            title: "Blog Post Not Found",
        };
    }

    return {
        title: `${post.title} | Saleszium Blog`,
        description: post.seo.metaDescription,
        keywords: post.seo.keywords,
        robots:
            "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
        alternates: {
            canonical: `https://saleszium.com/blogs/${post.slug}`,
        },
        openGraph: {
            locale: "en_GB",
            type: "article",
            title: post.title,
            description: post.seo.metaDescription,
            url: `https://saleszium.com/blogs/${post.slug}`,
            siteName: "Saleszium",
            publishedTime: post.publishedDate,
            modifiedTime: post.modifiedDate || post.publishedDate,
            authors: [post.author.name],
            tags: post.tags,
            images: [
                {
                    url: post.featuredImage,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.seo.metaDescription,
            images: [post.featuredImage],
        },
    };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) {
        notFound();
    }

    // Schema.org Article structured data
    const schemaData = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.seo.metaDescription,
        image: post.featuredImage,
        datePublished: post.publishedDate,
        dateModified: post.modifiedDate || post.publishedDate,
        author: {
            "@type": "Person",
            name: post.author.name,
            jobTitle: post.author.title,
            description: post.author.bio,
        },
        publisher: {
            "@type": "Organization",
            name: "Saleszium",
            logo: {
                "@type": "ImageObject",
                url: "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png",
            },
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `https://saleszium.com/blogs/${post.slug}`,
        },
        keywords: post.tags.join(", "),
        articleSection: post.category,
        wordCount: post.content.split(" ").length,
    };

    // Breadcrumb structured data
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://saleszium.com",
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "Blogs",
                item: "https://saleszium.com/blogs",
            },
            {
                "@type": "ListItem",
                position: 3,
                name: post.title,
                item: `https://saleszium.com/blogs/${post.slug}`,
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <BlogDetail post={post} />
        </>
    );
}
