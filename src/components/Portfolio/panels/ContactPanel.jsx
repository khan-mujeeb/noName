import { useState } from "react";
import { MdArrowOutward, MdCheck, MdContentCopy } from "react-icons/md";
import { profile, socialList } from "../../../data/index.js";

const ContactPanel = () => {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard unavailable
        }
    };

    return (
        <div className="panel-enter flex flex-col gap-6">
            <div className="border-b border-line pb-3">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    Social &amp; Contact
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
                    Let&apos;s Connect.
                </h2>
            </div>

            <p className="max-w-lg text-[15px] leading-[1.7] text-ink-muted">
                {profile.connectMessage}
            </p>

            <div className="flex flex-wrap items-center gap-5">
                <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-bg transition hover:opacity-85"
                >
                    <span>Send Email</span>
                    <MdArrowOutward className="h-4 w-4" />
                </a>

                <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="link-clean inline-flex items-center gap-1.5 text-sm font-medium text-ink"
                >
                    {copied ? (
                        <>
                            <MdCheck className="h-4 w-4 text-accent" />
                            <span>Copied</span>
                        </>
                    ) : (
                        <>
                            <MdContentCopy className="h-3.5 w-3.5 text-ink-muted" />
                            <span>{profile.email}</span>
                        </>
                    )}
                </button>
            </div>

            {socialList.length > 0 && (
                <div className="grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-2 sm:divide-y-0">
                    {socialList.map((item, idx) => (
                        <a
                            key={item.id}
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            className={`group flex items-baseline justify-between gap-3 py-3 transition sm:border-b sm:border-line ${
                                idx % 2 === 0 ? "sm:pr-5" : "sm:pl-5"
                            }`}
                        >
                            <span className="text-sm font-medium text-ink group-hover:text-accent">
                                {item.label}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs text-ink-subtle group-hover:text-ink">
                                <span>{item.value}</span>
                                <MdArrowOutward className="h-3 w-3" />
                            </span>
                        </a>
                    ))}
                </div>
            )}

            <p className="font-mono text-xs text-ink-subtle">
                {profile.phoneNumber} · {profile.location} ({profile.timeZone})
            </p>
        </div>
    );
};

export default ContactPanel;
