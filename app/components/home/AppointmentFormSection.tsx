export default function AppointmentFormSection() {
  return (
    <section className="bg-bg-1 relative overflow-hidden">
      {/* Left-half image — positioned at section level to avoid z-index stacking issues */}
      <div className="absolute inset-y-0 left-0 right-1/2 hidden lg:block">
        <img
          src="/assets/imgs/appointment/appointment-02.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="hs-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Spacer for image column */}
          <div className="hidden lg:block" />

          {/* Form column */}
          <div className="py-20 lg:py-28 lg:pl-16">
            <form action="#" className="bg-white p-10 md:p-14 rounded-2xl shadow-xl">
              <h3 className="text-3xl font-bold mb-8 text-common-heading">Book Appointment</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    placeholder="Full Name*"
                    className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address*"
                    className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1"
                  />
                </div>
                <div>
                  <input
                    type="date"
                    className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1 text-text-body"
                  />
                </div>
                <div>
                  <select className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1 text-text-body appearance-none">
                    <option>Pediatric Clinic</option>
                    <option>Diagnosis Clinic</option>
                    <option>Cardiac Clinic</option>
                  </select>
                </div>
                <div>
                  <select className="w-full h-[60px] px-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1 text-text-body appearance-none">
                    <option>Choose Doctor</option>
                    <option>Dr. Jalen Kothenbeutel</option>
                    <option>Dr. Jade Dayal</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <textarea
                    placeholder="Your Message"
                    className="w-full h-[140px] p-6 rounded-xl border border-gray-200 outline-none focus:border-theme-primary bg-bg-1 resize-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <button className="fill-btn w-full !rounded-xl" type="submit">
                    <span className="fill-btn-inner">
                      <span className="fill-btn-normal justify-center">
                        Now Appointment<i className="fa-regular fa-angle-right ml-2"></i>
                      </span>
                      <span className="fill-btn-hover justify-center">
                        Now Appointment<i className="fa-regular fa-angle-right ml-2"></i>
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
