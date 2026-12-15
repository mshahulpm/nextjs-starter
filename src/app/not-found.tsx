import Link from "next/link";

import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center">
      <Container className="py-24">
        <h1 className="text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 text-muted">
          The page you are looking for does not exist.
        </p>
        <Link href="/" className="mt-6 inline-block underline">
          Back to home
        </Link>
      </Container>
    </main>
  );
}
