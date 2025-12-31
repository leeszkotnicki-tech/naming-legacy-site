import { Link } from "wouter";

interface AuthorBylineProps {
  date: string;
  readTime: string;
  showFullBio?: boolean;
}

export function AuthorByline({ date, readTime, showFullBio = false }: AuthorBylineProps) {
  return (
    <div className="flex flex-col gap-4 mb-8">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-sm font-bold text-primary shrink-0">
          LS
        </div>
        <div>
          <Link href="/about">
            <span className="font-medium hover:text-primary cursor-pointer" data-testid="link-author">
              Lee Szkotnicki, PhD
            </span>
          </Link>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span data-testid="text-article-date">{date}</span>
            <span>·</span>
            <span data-testid="text-article-read-time">{readTime}</span>
          </div>
        </div>
      </div>
      {showFullBio && (
        <p className="text-sm text-muted-foreground italic border-l-2 border-primary/30 pl-4">
          Lee holds a PhD in Genetics from Duke University and founded Naming Legacy to help parents discover authentic, meaningful names from cultures around the world.
        </p>
      )}
    </div>
  );
}
