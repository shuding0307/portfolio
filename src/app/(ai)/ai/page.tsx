import { Portfolio } from "@/components/Portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ai", "ko");

export default function Page() {
  return <Portfolio role="ai" lang="ko" />;
}
