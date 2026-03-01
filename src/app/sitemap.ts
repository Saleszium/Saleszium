import { getAllBlogPosts } from "@/lib/blogData";

export default function sitemap() {
  const blogPosts = getAllBlogPosts();

  const blogUrls = blogPosts.map((post) => ({
    url: `https://saleszium.com/blogs/${post.slug}`,
    lastModified: new Date(post.modifiedDate || post.publishedDate),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: "https://saleszium.com/",
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: "https://saleszium.com/features",
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      url: "https://saleszium.com/about",
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      url: "https://saleszium.com/blogs",
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      url: "https://saleszium.com/pricing",
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      url: "https://saleszium.com/book-demo",
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    ...blogUrls,
  ];
}