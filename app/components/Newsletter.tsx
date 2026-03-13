export default function Newsletter() {
    return (
        <section className="relative mt-20">
            <div className="absolute top-0 left-0 w-full h-[60%] bg-bg-2 z-[-1]"></div>
            <div className="container mx-auto px-4 max-w-[1620px]">
                <div className="relative bg-theme-primary rounded-xl overflow-hidden p-10 lg:p-14 shadow-lg">
                    <div className="absolute inset-0 z-0">
                        <div
                            className="w-full h-full bg-cover bg-center bg-no-repeat opacity-20"
                            style={{ backgroundImage: "url('/assets/imgs/bg/intro-bg.png')" }}
                        ></div>
                    </div>
                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="w-full lg:w-1/2">
                            <div>
                                <h3 className="text-white text-3xl md:text-4xl font-bold m-0 leading-tight">Subscribe to Our News Letter</h3>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2">
                            <div>
                                <form action="#">
                                    <div className="relative flex flex-col sm:flex-row gap-4">
                                        <input 
                                            type="text" 
                                            placeholder="Enter Email Address" 
                                            className="w-full h-[60px] pl-6 pr-6 rounded-full border-none outline-none text-common-heading text-base"
                                        />
                                        <button className="fill-btn sm:absolute sm:top-0 sm:right-0 sm:h-[60px] whitespace-nowrap" type="submit">
                                            <span className="fill-btn-inner">
                                                <span className="fill-btn-normal">Subscribe Us</span>
                                                <span className="fill-btn-hover">Subscribe Us</span>
                                            </span>
                                            <span className="fill-btn-inner ml-2">
                                                <span className="fill-btn-normal"><i className="fa-light fa-bell-on"></i></span>
                                                <span className="fill-btn-hover"><i className="fa-light fa-bell-on"></i></span>
                                            </span>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
