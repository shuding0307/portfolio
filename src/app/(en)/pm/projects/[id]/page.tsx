import { ProjectDetail } from "@/components/ProjectDetail";
import { projectOrder } from "@/content/projects";
import { projectMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectOrder.pm.map((id) => ({ id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  return projectMetadata("pm", "en", (await params).id);
}

export default async function Page({ params }: Props) {
  return <ProjectDetail role="pm" lang="en" id={(await params).id} />;
}
