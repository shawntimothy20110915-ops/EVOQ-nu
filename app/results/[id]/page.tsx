import type { Metadata } from "next";
import { ResultsClient } from "@/components/ecosystem/results-client";
import { getDesignById } from "@/lib/designs";

type ResultsPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: ResultsPageProps): Promise<Metadata> {
  const { id } = await params;
  const design = getDesignById(id);

  return {
    title: design ? design.title : "Results",
    description:
      design?.summary ??
      "Review the generated detector ecosystem, subsystem species, and lifecycle plan.",
  };
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  const { id } = await params;
  const seededDesign = getDesignById(id);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16 lg:px-10 lg:py-20">
      <ResultsClient designId={id} initialDesign={seededDesign} />
    </div>
  );
}
