import { Portfolio } from "@/components/Portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("frontend", "en");

export default function Page() {
  return <Portfolio role="frontend" lang="en" />;
}
