const blogs = [
  {
    id: 1,
    title: "Getting Started with Next.js 14",
    excerpt: "Learn how to build modern web applications with Next.js 14 and its powerful App Router.",
    author: "John Doe",
    date: "2024-03-15",
    category: "Web Development",
    image: "https://picsum.photos/seed/nextjs/800/400",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Mastering Tailwind CSS",
    excerpt: "Deep dive into Tailwind CSS utilities and how to build beautiful UIs without writing custom CSS.",
    author: "Jane Smith",
    date: "2024-03-20",
    category: "CSS",
    image: "https://picsum.photos/seed/tailwind/800/400",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "React Server Components Explained",
    excerpt: "Understand the difference between server and client components and when to use each.",
    author: "Mike Johnson",
    date: "2024-03-25",
    category: "React",
    image: "https://picsum.photos/seed/react/800/400",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Building REST APIs with Node.js",
    excerpt: "A complete guide to building scalable and secure REST APIs using Node.js and Express.",
    author: "Sarah Williams",
    date: "2024-04-01",
    category: "Backend",
    image: "https://picsum.photos/seed/nodejs/800/400",
    readTime: "8 min read",
  },
];

const BlogDetailPage = async({params}) => {
    const {blogId} = await params;
    const blog = blogs.find(blog=> blog.id === parseInt(blogId))
    return (
        <div>
            <h4 className="text-3xl">Blog Detail coming soon...</h4>
            {
                blog && <div>
                    <h2 className="text-4xl font-bold">{blog.title}</h2>
                    <p>{blog.content}</p>
                </div>
            }
        </div>
    );
};

export default BlogDetailPage;