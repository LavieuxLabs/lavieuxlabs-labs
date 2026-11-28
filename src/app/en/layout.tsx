import "../globals.css";
import SiteShell from "@/components/SiteShell";
import { rootMetadata, rootViewport } from "@/i18n/rootMetadata";

export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function EnglishRootLayout({ children }: LayoutProps<"/en">) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
