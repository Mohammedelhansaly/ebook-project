import { Button } from "../../components/ui/button";
import { blogData } from "../../assets/data/data";
import BlogCard from "../../features/blogCard/BlogCard";

const Blog = () => {
  return (
    <div className="my-16 px-6 md:px-16 ">
      <div className=" flex items-center justify-between">
        <h2 className="text-2xl md:text-4xl font-semibold text-black ">
          latest Blog Posts
        </h2>
        <Button className="text-white px-6 py-5 bg-blue-800 hover:bg-blue-900">
          Read All Articles
        </Button>
      </div>
      <div className="my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogData.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
};

export default Blog;
