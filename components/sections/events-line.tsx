import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeEventsLine } from "@/content/site";

export function EventsLine() {
  return (
    <div className="border-t border-neutral-200 bg-neutral-50 py-5">
      <div className="container-page flex justify-center">
        <Link
          href={homeEventsLine.href}
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-green"
        >
          {homeEventsLine.text}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
