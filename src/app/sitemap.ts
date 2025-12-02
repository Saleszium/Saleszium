export default function sitemap() {
  return [
    {
      url: "https://rhinon.tech/",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: "https://rhinon.tech/features",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: "https://rhinon.tech/about",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: "https://rhinon.tech/pricing",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: "https://rhinon.tech/book-demo",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    }
  ]
}