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
}

export default function Breadcrumb({ title, items }: BreadcrumbProps) {
    const bgStatus = useBgImageLoader("/assets/imgs/bg/breadcrumb-bg.jpg");
    const bgClass =
        bgStatus === "loaded" ? "breadcrumb-bg-loaded" : bgStatus === "error" ? "" : "hero-bg-loading";

    return (
        <div className="relative z-10 bg-theme-primary py-64 mt-12 overflow-hidden">
            <div
                className={`absolute inset-0 z-[-1] bg-cover bg-center bg-no-repeat opacity-[0.2] ${bgClass}`}
                style={{ backgroundImage: "url('/assets/imgs/bg/breadcrumb-bg.jpg')" }}
            ></div>
            <div className="container mx-auto px-4 max-w-[1620px]">
                <div className="flex justify-center">
                    <div className="w-full text-center">
                        <h2 className="text-white text-5xl font-bold mb-4">{title}</h2>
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
