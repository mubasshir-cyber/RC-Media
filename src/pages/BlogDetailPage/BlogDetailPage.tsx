// ==========================================
// FILE 4: src/components/BlogDetailPage.tsx
// ==========================================

import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"

import { blogData } from "../../../data/blogData"

const BlogDetailPage = ({ slug }: { slug: string }) => {
  const blog = blogData.find((item) => item.slug === slug)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    })
  }, [])

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Blog not found
      </div>
    )
  }

  return (
    <main className="bg-[#f7f7f3] min-h-screen overflow-hidden">
      {/* HERO */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div data-aos="fade-up">
            <p className="uppercase tracking-[0.3em] text-[11px] text-neutral-500 mb-6">
              {blog.category}
            </p>

            <h1 className="text-5xl md:text-7xl font-light leading-tight mb-10">
              {blog.title}
            </h1>

            <div className="flex items-center gap-6 text-neutral-500 text-sm">
              <span>{blog.author}</span>
              <span>•</span>
              <span>{blog.date}</span>
              <span>•</span>
              <span>{blog.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE */}
      <section className="px-6 mb-24">
        <div
          className="max-w-6xl mx-auto rounded-[32px] overflow-hidden"
          data-aos="zoom-in"
        >
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-[700px] object-cover"
          />
        </div>
      </section>

      {/* CONTENT */}
      <section className="px-6 pb-32">
        <div
          className="max-w-3xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div className="text-neutral-700 text-lg leading-9">
            {blog.content.split("\n").map((paragraph, index) => (
              <p key={index} className="mb-8">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default BlogDetailPage