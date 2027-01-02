import type { MetadataRoute } from "next";
import { CATEGORY_LIST } from "@/lib/categories";
import { getAllPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const newestUpdate = posts.reduce(
    (latest, post) => (post.updated > latest ? post.updated : latest),
    "",
  );

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE.url}/`,
      lastModified: newestUpdate ? new Date(`${newestUpdate}T09:00:00+09:00`) : new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE.url}/tools/card-deduction`,
      lastModified: new Date(`${newestUpdate || "2026-11-15"}T09:00:00+09:00`),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/donation-deduction`,
      lastModified: new Date("2026-11-23T09:00:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/car-tax`,
      lastModified: new Date("2026-11-24T09:00:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/inheritance-tax`,
      lastModified: new Date("2027-01-02T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/comprehensive-property-tax`,
      lastModified: new Date("2027-01-01T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/property-tax`,
      lastModified: new Date("2026-12-31T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/capital-gains-tax`,
      lastModified: new Date("2026-12-30T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/retirement-income-tax`,
      lastModified: new Date("2026-12-28T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/social-insurance`,
      lastModified: new Date("2026-12-27T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/earned-income-deduction`,
      lastModified: new Date("2026-12-26T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/sme-employee-tax-reduction`,
      lastModified: new Date("2026-12-25T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/insurance-premium-credit`,
      lastModified: new Date("2026-12-24T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/dependent-deduction`,
      lastModified: new Date("2026-12-23T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/housing-fund-deduction`,
      lastModified: new Date("2026-12-22T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },    {
      url: `${SITE.url}/tools/education-tax-credit`,
      lastModified: new Date("2026-12-21T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/pension-tax-credit`,
      lastModified: new Date("2026-12-20T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools/medical-expense`,
      lastModified: new Date("2026-12-19T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/rent-tax-credit`,
      lastModified: new Date("2026-12-18T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/rent-conversion`,
      lastModified: new Date("2026-12-17T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/health-insurance`,
      lastModified: new Date("2026-12-16T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/acquisition-tax`,
      lastModified: new Date("2026-12-15T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/gift-tax`,
      lastModified: new Date("2026-12-14T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/broker-fee`,
      lastModified: new Date("2026-12-13T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/vat`,
      lastModified: new Date("2026-12-12T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/income-tax`,
      lastModified: new Date("2026-12-11T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/freelancer-3-3`,
      lastModified: new Date("2026-12-10T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/net-pay`,
      lastModified: new Date("2026-12-09T14:30:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/annual-leave-pay`,
      lastModified: new Date("2026-12-08T09:00:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/weekly-holiday-pay`,
      lastModified: new Date("2026-12-05T09:00:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/severance-pay`,
      lastModified: new Date("2026-12-06T09:00:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools/unemployment-benefit`,
      lastModified: new Date("2026-12-07T09:00:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/tools`,
      lastModified: new Date(`${newestUpdate || "2026-11-15"}T09:00:00+09:00`),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...CATEGORY_LIST.map((category) => ({
      url: `${SITE.url}/category/${category.slug}`,
      lastModified: newestUpdate ? new Date(`${newestUpdate}T09:00:00+09:00`) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE.url}/about`,
      lastModified: new Date(`${newestUpdate || "2026-11-15"}T09:00:00+09:00`),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE.url}/privacy`,
      lastModified: new Date(`${newestUpdate || "2026-11-15"}T09:00:00+09:00`),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE.url}/posts/${post.slug}`,
    lastModified: new Date(`${post.updated}T09:00:00+09:00`),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...staticPages, ...postPages];
}









