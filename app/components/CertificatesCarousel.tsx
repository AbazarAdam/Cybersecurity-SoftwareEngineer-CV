"use client";

import { certifications } from "@/app/data/content";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

type Props = {
    viewLabel: string;
};

export default function CertificatesCarousel({ viewLabel }: Props) {
    const midPoint = Math.ceil(certifications.length / 2);
    const row1 = certifications.slice(0, midPoint);
    const row2 = certifications.slice(midPoint);

    return (
        <div className="w-full space-y-6 overflow-hidden py-4">
            <MarqueeRow items={row1} direction="left" viewLabel={viewLabel} />
            <MarqueeRow items={row2} direction="right" viewLabel={viewLabel} />
        </div>
    );
}

function MarqueeRow({
    items,
    direction,
    viewLabel,
}: {
    items: typeof certifications;
    direction: "left" | "right";
    viewLabel: string;
}) {
    return (
        <div className="marquee-mask w-full overflow-hidden motion-reduce:overflow-x-auto">
            <div
                className={`flex w-max hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none ${direction === "left" ? "animate-scroll-left" : "animate-scroll-right"
                    }`}
            >
                {[...items, ...items].map((cert, index) => (
                    <CertificateCard
                        key={`${cert.title}-${index}`}
                        cert={cert}
                        viewLabel={viewLabel}
                        duplicate={index >= items.length}
                    />
                ))}
            </div>
        </div>
    );
}

function CertificateCard({
    cert,
    viewLabel,
    duplicate,
}: {
    cert: (typeof certifications)[0];
    viewLabel: string;
    duplicate: boolean;
}) {
    return (
        <div
            aria-hidden={duplicate || undefined}
            className="group relative me-5 flex w-[260px] flex-shrink-0 flex-col overflow-hidden rounded-xl border border-glass-border bg-glass p-5 backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:border-neon-blue/50 hover:shadow-[0_0_24px_var(--neon-glow)]"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="mb-4">
                    <h3 className="font-display text-sm font-bold leading-tight text-foreground group-hover:text-neon-blue">
                        {cert.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium uppercase tracking-wider text-muted">
                        {cert.issuer}
                    </p>
                </div>

                <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={duplicate ? -1 : undefined}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-glass-border bg-neon-blue/5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-neon-blue hover:bg-neon-blue hover:text-white"
                >
                    <span>{viewLabel}</span>
                    <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" />
                </a>
            </div>
        </div>
    );
}
