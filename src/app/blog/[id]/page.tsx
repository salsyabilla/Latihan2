import BlogCard from "./[title]/components/BlogCard";

interface BlogProps {
  params: { id: string; title: string };
}

export default function BlogDetail({ params }: BlogProps) {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">
        Detail Blog dengan ID: {params.id}
      </h1>

      <BlogCard 
        title={params.title} 
        description={`Ini adalah blog dengan ID: ${params.id}`} 
      />
    </div>
  );
}
