import { Title } from "@/components/ui/Title/Title";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-2 px-4 py-16">
      <Title level="page">Applyst</Title>
      <p className="text-sm text-neutral-600">Track every job application to its next step.</p>
    </main>
  );
}
