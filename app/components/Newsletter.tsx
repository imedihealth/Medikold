"use client";
import { useState } from "react";
import { FORM_TURNSTILE_ACTIONS, submitLead } from "@/lib/leads";
import TurnstileWidget from "./TurnstileWidget";

export default function Newsletter() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [turnstileToken, setTurnstileToken] = useState("");
    const [turnstileResetKey, setTurnstileResetKey] = useState(0);
    const [captchaNotice, setCaptchaNotice] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;
        if (!turnstileToken) {
            setCaptchaNotice(true);
            return;
        }
        setCaptchaNotice(false);
        setStatus("loading");
        try {
            const saved = await submitLead("Newsletter Signup", { email }, turnstileToken);
            setStatus(saved ? "success" : "error");
        } finally {
            setTurnstileToken("");
            setTurnstileResetKey((k) => k + 1);
        }
    };

    return (
        <section className="relative py-24 mt-12 mb-12 overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] h-[500px] bg-theme-primary/10 blur-[100px] rounded-full z-[-1]"></div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-theme-primary to-theme-secondary p-10 md:p-14 lg:p-20 shadow-2xl">
                    {/* Decorative patterns */}
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4"></div>

                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                        <div className="w-full lg:w-5/12 text-center lg:text-left">
                            <span className="mk-eyebrow inline-block px-4 py-2 rounded-full bg-white/20 text-white mb-6 backdrop-blur-sm border border-white/10">Newsletter</span>
                            <h3 className="mk-font-display text-white text-4xl md:text-5xl lg:text-5xl leading-[1.08] mb-6">
                                Subscribe to Our Newsletter
                            </h3>
                            <p className="mk-font-ui text-white/80 text-lg md:text-xl leading-relaxed mb-0">Stay updated with our latest medical news, insights, and exclusive health tips delivered straight to your inbox.</p>
                        </div>

                        <div className="w-full lg:w-6/12 max-w-xl mx-auto lg:mx-0 lg:ml-auto">
                            <form onSubmit={handleSubmit} className="relative group form-subscribe">
                                <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center bg-white p-2 px-4 rounded-2xl sm:rounded-full shadow-lg gap-2 sm:gap-1.5 transition-all duration-300">

                                    {/* Adjusted Absolute Envelope Icon */}
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-theme-primary/50 text-lg hidden sm:block pointer-events-none px-1">
                                        <i className="fa-light fa-envelope-open-text"></i>
                                    </div>
                                    <div className="flex-1 min-w-0 w-full">
                                        {status === "success" ? (
                                            <p className="mk-font-ui w-full h-10 sm:h-11 pl-4 sm:pl-10 pr-3 flex items-center justify-center sm:justify-start text-gray-800 text-sm font-medium m-0">
                                                <i className="fa-solid fa-circle-check text-green-500 mr-2"></i>
                                                You&apos;re subscribed — thanks!
                                            </p>
                                        ) : (
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="Enter your email"
                                                className="mk-font-ui w-full !bg-transparent h-10 sm:h-11 !px-4 sm:!pl-10 sm:!pr-3 !border-none !outline-none text-gray-800 text-sm placeholder-gray-400 focus:!ring-0 !shadow-none"
                                                required
                                            />
                                        )}
                                    </div>


                                    <button
                                        type="submit"
                                        disabled={status === "loading" || status === "success" || !turnstileToken}
                                        className="mk-font-ui w-full sm:w-auto h-10 sm:h-11 px-6 bg-theme-secondary hover:bg-theme-primary disabled:opacity-60 disabled:cursor-default text-white text-sm font-bold rounded-xl sm:rounded-full transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap shadow-md hover:shadow-xl transform hover:-translate-y-0.5 disabled:hover:translate-y-0"
                                    >
                                        {status === "loading" ? (
                                            <>
                                                <span>Sending</span>
                                                <i className="fa-solid fa-spinner fa-spin"></i>
                                            </>
                                        ) : status === "success" ? (
                                            <>
                                                <span>Done</span>
                                                <i className="fa-solid fa-check"></i>
                                            </>
                                        ) : (
                                            <>
                                                <span>Subscribe</span>
                                                <i className="fa-regular fa-paper-plane"></i>
                                            </>
                                        )}
                                    </button>
                                </div>

                                {status !== "success" && (
                                    <TurnstileWidget
                                        action={FORM_TURNSTILE_ACTIONS["Newsletter Signup"]}
                                        onToken={(token) => {
                                            setTurnstileToken(token);
                                            if (token) setCaptchaNotice(false);
                                        }}
                                        resetKey={turnstileResetKey}
                                        theme="light"
                                        className="mt-4 flex justify-center sm:justify-start"
                                    />
                                )}

                                {captchaNotice && <p role="alert" className="mt-2 text-sm text-white">Please verify that you are human before subscribing.</p>}
                                {status === "error" && <p role="alert" className="mt-3 text-sm text-white">We could not save your subscription. Please try again.</p>}

                                {status !== "success" && (
                                    <p className="mk-font-ui text-white/60 text-xs mt-3 text-center sm:text-left sm:pl-5">
                                        <i className="fa-solid fa-lock text-[10px] mr-1.5"></i>
                                        We care about your data in our{" "}
                                        <a href="#" className="underline hover:text-white transition-colors">privacy policy</a>.
                                    </p>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
