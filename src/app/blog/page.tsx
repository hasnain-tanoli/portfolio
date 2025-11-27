import SectionHeader from '@/components/ui/SectionHeader';
import BlogCard from '@/components/ui/BlogCard';
import dbConnect from '@/lib/db';
import Post, { IPost } from '@/models/Post';
import Scene from '@/components/canvas/Scene';
import DataStream from '@/components/canvas/DataStream';

// Dummy data for fallback
const dummyPosts = [
  {
    title: "The Future of AI Agents",
    excerpt: "Exploring how autonomous agents are reshaping software development and what it means for the future of coding.",
    slug: "future-of-ai-agents",
    createdAt: new Date().toISOString(),
    tags: ["AI", "Agents", "Future"]
  },
  {
    title: "Mastering React Server Components",
    excerpt: "A deep dive into the architecture of RSCs and how to leverage them for maximum performance in Next.js applications.",
    slug: "mastering-rsc",
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    tags: ["React", "Next.js", "Performance"]
  },
  {
    title: "Three.js Performance Tips",
    excerpt: "Optimizing WebGL scenes for 60fps across all devices. Techniques for geometry instancing and texture compression.",
    slug: "threejs-performance",
    createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
    tags: ["WebGL", "Three.js", "Optimization"]
  }
];

async function getPosts() {
  try {
    await dbConnect();
    const posts = await Post.find({}).sort({ createdAt: -1 });
    if (posts.length === 0) return dummyPosts;
    return JSON.parse(JSON.stringify(posts));
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return dummyPosts;
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 3D Background Layer */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <Scene className="w-full h-full">
          <ambientLight intensity={0.5} />
          <DataStream />
        </Scene>
      </div>

      <div className="container mx-auto px-6 py-24 relative z-10">
        <SectionHeader 
          title="TRANSMISSIONS" 
          subtitle="THOUGHTS FROM THE CORE" 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post: IPost | typeof dummyPosts[0], index: number) => (
            <BlogCard
              key={index}
              index={index}
              title={post.title}
              excerpt={post.excerpt}
              slug={post.slug}
              date={post.createdAt.toString()}
              tags={post.tags}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
