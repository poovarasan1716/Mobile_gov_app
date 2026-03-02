import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Study Material — UPSCPrep | 340+ UPSC PDFs, Notes & PYQ Papers",
    description:
        "Download 340+ expert-curated UPSC study material PDFs covering Polity, History, Geography, Economics, Science, Environment, and Current Affairs. Free and premium resources.",
    keywords: "UPSC study material, IAS notes PDF, UPSC books download, civil services notes, NCERT summary UPSC",
};

export default function StudyMaterialLayout({ children }: { children: React.ReactNode }) {
    return children;
}
