import { Container } from "@/components/container";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <main className="flex flex-1 items-center">
      <Container className="py-24">
        <h1 className="text-4xl font-semibold tracking-tight">
          {siteConfig.name}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Start editing <code className="font-mono">src/app/page.tsx</code>. The
          page updates as you save.
        </p>
      </Container>
    </main>
  );
}
