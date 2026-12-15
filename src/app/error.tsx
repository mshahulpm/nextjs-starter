"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

import { Container } from "@/components/container";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Send this to your error reporting service.
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center">
      <Container className="py-24">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-6 rounded-md border px-4 py-2 text-sm"
        >
          Try again
        </button>
      </Container>
    </main>
  );
}
