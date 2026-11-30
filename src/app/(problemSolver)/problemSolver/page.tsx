import { Portfolio } from "@/components/Portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("problemSolver", "ko");

export default function Page() {
  return <Portfolio role="problemSolver" lang="ko" />;
}
