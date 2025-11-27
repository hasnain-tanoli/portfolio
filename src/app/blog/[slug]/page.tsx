import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/atom-one-dark.css'; // Import highlight.js style
import SectionHeader from '@/components/ui/SectionHeader';
import ProgressBar from '@/components/ui/ProgressBar';
import dbConnect from '@/lib/db';
import Post, { IPost } from '@/models/Post';
import { notFound } from 'next/navigation';

// Dummy data for fallback
const dummyPost = {
  title: "The Future of AI Agents",
  excerpt: "Exploring how autonomous agents are reshaping software development and what it means for the future of coding.",
  slug: "future-of-ai-agents",
  createdAt: new Date().toISOString(),
  tags: ["AI", "Agents", "Future"],
  content: `
# The Rise of Autonomous Agents

Artificial Intelligence is no longer just a tool; it's becoming a collaborator. **Autonomous agents** are the next frontier in software development.

## What are Agents?

Agents are systems that can:
1. Perceive their environment
2. Reason about it
3. Take actions to achieve a goal

\`\`\`python
class Agent:
    def __init__(self, name):
        self.name = name
        
    def think(self, observation):
        # Neural processing here
        return "Action"
\`\`\`

## The Impact on Coding

As developers, we are moving from writing every line of code to orchestrating systems that write code for us. This shift requires a new set of skills:
- Prompt Engineering
- System Architecture
- AI Ethics

> "The future is not just about writing code, but about designing the minds that write it."
  `
};

async function getPost(slug: string) {
  try {
    await dbConnect();
    const post = await Post.findOne({ slug });
    if (!post) {
      // Return dummy post if slug matches (for demo)
      if (slug === dummyPost.slug) return dummyPost;
      return null;
    }
    return JSON.parse(JSON.stringify(post));
  } catch (error) {
    console.error("Failed to fetch post:", error);
    // Return dummy post for demo if DB fails
    if (slug === dummyPost.slug) return dummyPost;
    return null;
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen pb-24">
      <ProgressBar />
      
      <div className="container mx-auto px-6 pt-32">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <div className="flex gap-2 mb-4">
              {post.tags.map((tag: string) => (
                <span key={tag} className="text-neon-cyan text-xs font-mono border border-neon-cyan/20 px-2 py-1 rounded">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            <p className="text-muted font-mono text-sm">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-a:text-neon-cyan prose-pre:bg-[#1a1a1a] prose-pre:border prose-pre:border-white/10">
            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
              {post.content}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
