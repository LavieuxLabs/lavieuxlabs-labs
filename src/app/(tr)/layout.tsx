import "../globals.css";
import SiteShell from "@/components/SiteShell";
import { rootMetadata, rootViewport } from "@/i18n/rootMetadata";

export const metadata = rootMetadata("tr");
export const viewport = rootViewport;

export default function TurkishRootLayout({ children }: LayoutProps<"/">) {
  return <SiteShell locale="tr">{children}</SiteShell>;
}
