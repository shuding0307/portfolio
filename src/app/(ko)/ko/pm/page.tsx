import { Portfolio } from "@/components/Portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("pm", "ko");

export default function Page() {
  return <Portfolio role="pm" lang="ko" />;
}
