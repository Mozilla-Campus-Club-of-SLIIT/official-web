"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { useState } from "react"

const blogPosts = [
  {
    id: "1",
    title: "Java and it’s benefits compared to other programming languages",
    imageUrl: "/assets/blog1.png",
    excerpt:
      "The name of this programming language, JAVA is coming from Indonesian islands where there are huge coffee plantations. The similarity of both the programming language name and the coffee, is that word Java is synonymous with coffee in english language.",
    author: "Charuka Wanigasinghe",
    date: "2024-07-17",
    tags: ["Tech", "Java"],
    mediumUrl:
      "https://medium.com/@sliitmozilla/java-and-its-benefits-compared-to-other-programming-languages-e51f9b93e7ec",
  },
  {
    id: "2",
    title: "Cyberwarfare: How does it impact everyday life?",
    imageUrl: "/assets/blog3.png",
    excerpt: "Unlike traditional warfare, cyberwarfare attacks the digital realm...",
    author: "Thisak Gunasekara",
    date: "2024-07-17",
    tags: ["Cybersecurity", "Cyberwarfare"],
    mediumUrl:
      "https://medium.com/@sliitmozilla/cyberwarfare-how-does-it-impact-everyday-life-b5692a7cf6cd",
  },
  {
    id: "3",
    title: "Virtualization and Linux",
    imageUrl: "/assets/blog2.png",
    excerpt: "What is virtualization and how does it work with Linux?...",
    author: "Hinesha Perera",
    date: "2024-07-17",
    tags: ["Linux", "Virtualization", "Hyper-V"],
    mediumUrl: "https://medium.com/@sliitmozilla/virtualization-and-linux-d9da8da84407",
  },
  {
    id: "4",
    title: "Introduction to Git: Understanding the Basics",
    imageUrl: "/assets/blog4.png",
    excerpt:
      "If you are in software development, version control systems (VCS) is must have tools to manage source code. They allow several developers to collaborate on a project, track changes and keep all of those long-term history into your application.",
    author: "Romeshika Dewmini",
    date: "2024-07-17",
    tags: ["Git", "Version Controlling", "GitHub"],
    mediumUrl:
      "https://medium.com/@sliitmozilla/introduction-to-git-understanding-the-basics-0ee3955c87e1",
  },
  {
    id: "5",
    title: "Cloud Security: Best Practices for Protecting Your Data",
    imageUrl: "/assets/blog5.png",
    excerpt:
      "As more organisations move to the cloud, protecting sensitive data has become a top priority. Cloud environments present new security challenges in addition to many benefits like scalability, cost efficiency, and accessibility.",
    author: "Leena Jilain",
    date: "2024-07-17",
    tags: ["Cloud", "Security", "Cloud Security"],
    mediumUrl:
      "https://medium.com/@sliitmozilla/cloud-security-best-practices-for-protecting-your-data-11f0ad7bea3c",
  },
  {
    id: "6",
    title: "Understanding the prevailing AI applications",
    imageUrl: "/assets/blog6.png",
    excerpt:
      "While there is a prevailing doubt about the rise and development of AI affecting the jobs of humans there are numerous examples that shows that shows AI is shaping the future better.",
    author: "Lakshi Senadheera",
    date: "2024-07-17",
    tags: ["AI", "Artificial Intelligence", "AI Applications"],
    mediumUrl:
      "https://medium.com/@sliitmozilla/understanding-the-prevailing-ai-applications-1c50b25d0c61",
  },
  {
    id: "7",
    title: "Top 5 Cyber Threats Every University Student Should Know",
    imageUrl: "/assets/blog7.png",
    excerpt:
      "As a university student, you're constantly connected to the internet for research, assignments, social media, and entertainment. While the digital world offers incredible opportunities, it also exposes you to various cyber threats that can compromise your personal information, academic work, and financial security.",
    author: "Heshan Kariyawasam",
    date: "2025-08-28",
    tags: ["Cybersecurity", "Cyber Threats"],
    mediumUrl:
      "https://medium.com/@sliitmozilla/top-5-cyber-threats-every-university-student-should-know-ccd74a9773ac",
  },
  {
    id: "8",
    title: "A Beginner’s Guide to Mastering APIs with Postman and HTTPie",
    imageUrl: "/assets/blog8.png",
    excerpt:
      "APIs power most of the apps we use every day, from logging in with Google to checking the weather or ordering food online. But for beginners, APIs can feel like a mysterious black box.",
    author: "Janitha Gamage",
    date: "2025-09-30",
    tags: ["API", "HTTPie", "Postman"],
    mediumUrl:
      "https://medium.com/@sliitmozilla/a-beginners-guide-to-mastering-apis-with-postman-and-httpie-6ba30d109491",
  },
  {
    id: "9",
    title: "Practical DevOps Playbook for Deploying Academic Projects",
    imageUrl: "/assets/blog9.png",
    excerpt:
      "University projects usually begin with tons of ideas and excitement. But as the deadline approaches, you may hear, ‘Wait, it only works on my laptop!, That’s where DevOps comes in.",
    author: "Sadeesha Perera",
    date: "2025-10-31",
    tags: ["DevOps", "Continuous Integration", "Continuous Deployment"],
    mediumUrl:
      "https://medium.com/@sliitmozilla/practical-devops-playbook-for-deploying-academic-projects-1a2f569a05d1",
  },
]

// Sort blogs by date descending (recent first)
const sortedBlogPosts = [...blogPosts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
)

export default function Blog() {
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 6
  const totalPages = Math.ceil(sortedBlogPosts.length / postsPerPage)

  // Calculate the posts to display on current page
  const startIndex = (currentPage - 1) * postsPerPage
  const endIndex = startIndex + postsPerPage
  const currentPosts = sortedBlogPosts.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">Editor&apos;s Corner</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentPosts.map((post) => (
            // Commented out the original internal link for blog pages:
            // <Link href={`/blog/${post.id}`} key={post.id}>
            //   ...
            // </Link>

            <a key={post.id} href={post.mediumUrl} target="_blank" rel="noopener noreferrer">
              <Card className="h-full hover:shadow-lg transition-shadow">
                <div className="relative h-48 w-full">
                  <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="line-clamp-2 text-orange-600">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{post.author}</span>
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                    className={
                      currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"
                    }
                  />
                </PaginationItem>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      onClick={() => handlePageChange(page)}
                      isActive={currentPage === page}
                      className="cursor-pointer"
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                    className={
                      currentPage === totalPages
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}

        <div className="mt-8 text-center">
          <a
            href="https://medium.com/@sliitmozilla"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-block font-medium text-primary group no-underline 
                 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[1px] after:bg-current 
                 after:w-0 after:transition-[width] after:duration-300 hover:after:w-full"
          >
            View More Blogs
            <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        <section
          aria-labelledby="medium-heading"
          className="mt-12 rounded-lg border border-orange-200 bg-orange-50 px-6 py-10 text-center sm:px-10 sm:py-12"
        >
          <h2 id="medium-heading" className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Follow us on Medium
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Explore more tech insights, stories, and articles from the Mozilla Campus Club of SLIIT.
          </p>
          <a
            href="https://medium.com/@sliitmozilla"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-orange-600 px-6 py-3 font-medium text-white transition-colors hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
          >
            Follow on Medium <ChevronRight aria-hidden="true" className="ml-2 h-5 w-5" />
          </a>
        </section>
      </div>
    </div>
  )
}
