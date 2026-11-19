"use client";

import Link from "next/link";
import { useBgImageLoader } from "@/app/hooks/useBgImageLoader";

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbProps {
    title: string;
    items: BreadcrumbItem[];
    bgImage?: string;
    className?: string;
    headingTag?: "h1" | "p";
}

export default function Breadcrumb({
    title,
    items,
    bgImage,
    className = "",
    headingTag = "h1",
}: BreadcrumbProps) {
    const defaultBg = "/assets/imgs/bg/breadcrumb-bg.jpg";
    const src = bgImage || defaultBg;
    const bgStatus = useBgImageLoader(src);
    const bgClass =
        bgStatus === "loaded" ? "breadcrumb-bg-loaded" : bgStatus === "error" ? "" : "hero-bg-loading";
    const HeadingTag = headingTag;

    return (
        <div className="relative z-10 bg-theme-primary py-64 overflow-hidden">
            <div
                className={`absolute inset-0 z-[-1] bg-cover bg-center bg-no-repeat opacity-[0.2] ${bgClass}`}
                style={{ backgroundImage: `url('${src}')` }}
            ></div>
            <div className={`container mx-auto px-4 max-w-7xl ${className}`}>
                <div className="flex justify-center">
                    <div className="w-full text-center">
                        <HeadingTag className="text-white text-5xl font-bold mb-4">{title}</HeadingTag>
                        <div>
                            <nav>
                                <ul className="flex items-center justify-center gap-2 flex-wrap">
                                    {items.map((item, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <span className="text-white text-lg font-medium">
                                                {item.href ? (
                                                    <Link href={item.href} className="hover:text-theme-secondary transition-colors">{item.label}</Link>
                                                ) : (
                                                    item.label
                                                )}
                                            </span>
                                            {i < items.length - 1 && (
                                                <span className="text-white text-sm"><i className="fa-regular fa-angle-right"></i></span>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
