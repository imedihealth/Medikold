import PageShell from "../components/PageShell";
import Newsletter from "../components/Newsletter";
import Script from "next/script";

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "url": "https://medikold.com/contact",
    "name": "Contact Medikold",
    "description":
      "Get in touch with Medikold for home healthcare services, nursing care, and 24/7 medical support.",
    "mainEntity": {
      "@type": "MedicalBusiness",
      "name": "Medikold",
      "url": "https://medikold.com",
      "logo": "https://medikold.com/logo.png",
      "image": "https://medikold.com/og-image.jpg",
      "email": [
        "contact@medikold.com",
        "support@medikold.com"
      ],
      "telephone": [
        "+919876543210",
        "+919876543211"
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Your Actual Address Here",
        "addressLocality": "Jodhpur",
        "addressRegion": "Rajasthan",
        "postalCode": "342001",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 26.2835,
        "longitude": 72.9892
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+919876543210",
          "contactType": "customer support",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        },
        {
          "@type": "ContactPoint",
          "telephone": "+919876543211",
          "contactType": "emergency",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        }
      ],
      "areaServed": {
        "@type": "Country",
        "name": "India"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        }
      ],
      "availableService": [
        { "@type": "MedicalTherapy", "name": "Injections at home" },
        { "@type": "MedicalTherapy", "name": "Dressing at home" },
        { "@type": "MedicalTherapy", "name": "Post OP care" },
        { "@type": "MedicalTherapy", "name": "Wound care" },
        { "@type": "MedicalTherapy", "name": "Fracture care" },
        { "@type": "MedicalTherapy", "name": "Stroke care" },
        { "@type": "MedicalTherapy", "name": "Cardiac care" },
        { "@type": "MedicalTherapy", "name": "Cancer care" },
        { "@type": "MedicalTherapy", "name": "Diabetic care" }
      ],
      "sameAs": [
        "https://www.facebook.com/",
        "https://www.instagram.com/"
      ]
    }
  };

  return (
    <PageShell>
      {/* ✅ JSON-LD Schema */}
      <Script
        id="contact-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main className="bg-white">

        {/* HERO */}
        <section className="relative h-[450px] md:h-[550px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2070"
              alt="Medical Contact Header"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-theme-secondary/90 to-theme-secondary/40"></div>
          </div>

          <div className="container mx-auto px-4 z-10 relative">
            <div className="max-w-3xl">
              <span className="inline-block py-1 px-4 mb-6 text-sm font-bold text-white bg-theme-primary rounded-full uppercase tracking-widest">
                24/7 Medical Support
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                Get in Touch with <span className="text-theme-primary">Medikold</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-xl">
                Our dedicated team is ready to assist with your healthcare needs.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT INFO */}
        <div className="py-24">
          <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">

            <div className="p-8 shadow-xl rounded-2xl text-center">
              <h3 className="text-xl font-bold mb-3">Location</h3>
              <p>Jodhpur, Rajasthan, India</p>
            </div>

            <div className="p-8 shadow-xl rounded-2xl text-center">
              <h3 className="text-xl font-bold mb-3">Email</h3>
              <p>contact@medikold.com</p>
              <p>support@medikold.com</p>
            </div>

            <div className="p-8 shadow-xl rounded-2xl text-center">
              <h3 className="text-xl font-bold mb-3">Phone</h3>
              <p>+91 98765 43210</p>
              <p>+91 98765 43211</p>
            </div>

          </div>
        </div>

        {/* FORM */}
        <div className="container mx-auto px-4 pb-24 max-w-3xl">
          <form className="space-y-6">
            <input type="text" placeholder="Full Name" className="w-full p-4 border rounded-xl" />
            <input type="email" placeholder="Email" className="w-full p-4 border rounded-xl" />
            <textarea placeholder="Message" className="w-full p-4 border rounded-xl h-40"></textarea>
            <button className="px-8 py-4 bg-theme-primary text-white rounded-xl">
              Send Message
            </button>
          </form>
        </div>

        <Newsletter />
      </main>
    </PageShell>
  );
}