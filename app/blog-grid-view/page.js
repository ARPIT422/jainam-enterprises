import BlogCards from "@/components/BlogCards";

export const metadata = {
  title: "Blogs – Jainam Enterprises",
  alternates: { canonical: "/blog-grid-view/" },
};

export default function Blogs() {
  return <BlogCards page={1} />;
}
