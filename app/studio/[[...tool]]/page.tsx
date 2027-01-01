import type { Metadata } from "next";
import SanityStudio from "../../../components/sanity-studio";

export const metadata: Metadata = {
  title: "Project editor — Richard Gichuki Macharia",
  robots: { index: false, follow: false },
};

export const dynamic = "force-static";

export default function StudioPage() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return (
      <main className="studio-setup">
        <h1>Connect your Sanity project</h1>
        <p>Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and <code>NEXT_PUBLIC_SANITY_DATASET</code> to <code>.env.local</code>, then restart the dev server.</p>
        <p>See <code>SANITY_SETUP.md</code> for the one-time setup and project import steps.</p>
      </main>
    );
  }

  return <SanityStudio />;
}
