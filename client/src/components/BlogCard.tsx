import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import type { BlogPost } from "@shared/schema";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Card className="hover-lift overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <i className="fas fa-newspaper text-4xl text-muted-foreground mb-2"></i>
          <p className="text-sm text-muted-foreground">Blog Post Image</p>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="text-sm text-accent font-medium mb-2" data-testid={`blog-category-${post.id}`}>
          {post.category}
        </div>
        <h3 className="text-xl font-bold mb-3 hover:text-primary transition-colors" data-testid={`blog-title-${post.id}`}>
          <Link href={`/blog/${post.id}`}>
            {post.title}
          </Link>
        </h3>
        <p className="text-muted-foreground mb-4" data-testid={`blog-excerpt-${post.id}`}>
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground" data-testid={`blog-date-${post.id}`}>
            {formatDate(post.publishedAt)}
          </div>
          <Link 
            href={`/blog/${post.id}`} 
            className="text-sm font-medium text-primary hover:underline"
            data-testid={`blog-read-more-${post.id}`}
          >
            Read More
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
