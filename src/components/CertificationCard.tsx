import { Award, ExternalLink } from "lucide-react";
import GlassCard from "./GlassCard";

export default function CertificationCard({
  name,
  org,
  date,
  credentialUrl,
  index,
}: {
  name: string;
  org: string;
  date: string;
  credentialUrl?: string;
  index: number;
}) {
  return (
    <GlassCard index={index} className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
        <Award size={20} />
      </div>
      <div className="flex-1">
        <h3 className="font-heading font-semibold text-text">{name}</h3>
        <p className="text-sm text-muted">
          {org} &middot; {date}
        </p>
        {credentialUrl && (
          <a
            href={credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-secondary hover:underline"
          >
            Credential <ExternalLink size={12} />
          </a>
        )}
      </div>
    </GlassCard>
  );
}
