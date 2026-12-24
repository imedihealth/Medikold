import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import Breadcrumb from "../../components/Breadcrumb";
import Newsletter from "../../components/Newsletter";
import { SchemaScript } from "../../components/SchemaScript";
import { BUSINESS_URL } from "@/lib/business-config";
import {
  DOCTOR_PROFILES,
  DOCTOR_PROFILE_BY_SLUG,
  buildDoctorCanonicalUrl,
} from "@/lib/doctors";
import {
  generateBreadcrumbSchema,
} from "@/lib/schema";
import type { BreadcrumbItem, LDJsonSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo-metadata";

type DoctorSlugPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return DOCTOR_PROFILES.map((doctor) => ({ slug: doctor.slug }));
}

export async function generateMetadata({ params }: DoctorSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = DOCTOR_PROFILE_BY_SLUG.get(slug);

  if (!doctor) {
    return {
      title: "Doctor Profile Not Found",
      description: "The requested doctor profile could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalUrl = buildDoctorCanonicalUrl(doctor.slug);

  return buildPageMetadata({
    title: `${doctor.name} | Doctor Profile`,
    description: doctor.description,
    canonicalPath: canonicalUrl,
    ogType: "profile",
    images: [
      {
        url: `${BUSINESS_URL}${doctor.image}`,
        alt: doctor.name,
      },
    ],
  });
}

export default async function DoctorSlugPage({ params }: DoctorSlugPageProps) {
  const { slug } = await params;
  const doctor = DOCTOR_PROFILE_BY_SLUG.get(slug);

  if (!doctor) {
    notFound();
  }

  const canonicalUrl = buildDoctorCanonicalUrl(doctor.slug);

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", url: BUSINESS_URL },
    { label: "Doctor", url: `${BUSINESS_URL}/doctor` },
    { label: doctor.name, url: canonicalUrl },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  const doctorPersonSchema: LDJsonSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${canonicalUrl}#person`,
    name: doctor.name,
    jobTitle: doctor.role,
    affiliation: [
      { "@type": "Organization", name: "UN:BLOC" },
      { "@type": "Organization", name: "IMEDI.HEALTH" },
      { "@type": "Organization", name: "ABCD Health" },
    ],
    description: doctor.description,
    url: canonicalUrl,
    image: `${BUSINESS_URL}${doctor.image}`,
    knowsAbout: doctor.expertise,
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Medical Qualifications",
        name: doctor.credentials,
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Medical Registration",
        name: `${doctor.registrationCouncil} Reg. No. ${doctor.registrationNumber} (${doctor.registrationYear}, ${doctor.registrationStatus})`,
        recognizedBy: {
          "@type": "Organization",
          name: doctor.registrationCouncil,
        },
      },
    ],
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Medical Council of India registration number",
      value: doctor.registrationNumber,
      description: `${doctor.registrationCouncil}, registered in ${doctor.registrationYear}; status: ${doctor.registrationStatus}`,
    },
  };

  return (
    <PageShell>
      <main>
        <SchemaScript
          schema={[breadcrumbSchema, doctorPersonSchema]}
          id="doctor-profile-schema"
        />

        <Breadcrumb
          headingTag="p"
          title={doctor.name}
          items={[
            { label: "Home", href: "/" },
            { label: "Doctor", href: "/doctor" },
            { label: doctor.name },
          ]}
          bgImage={doctor.coverImage}
        />

        <section className="doctor-details-area section-space">
          <div className="container">
            <div className="row gy-50 align-items-center">
              <div className="col-xxl-4 col-xl-4 col-lg-5">
                <div className="doctor-details-thumb w-img">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full object-cover rounded-xl"
                  />
                </div>
              </div>

              <div className="col-xxl-8 col-xl-8 col-lg-7">
                <div className="doctor-details-content">
                  <h1 className="doctor-name">{doctor.name}</h1>
                  <span className="doctor-designation">{doctor.role}</span>
                  <ul className="mt-15 mb-15 list-disc pl-5 space-y-1">
                    {doctor.leadershipRoles.map((item) => (
                      <li key={item}><strong>{item}</strong></li>
                    ))}
                  </ul>
                  <p className="mt-15 mb-10">{doctor.credentials}</p>
                  <p className="mb-10"><strong>Medical registration:</strong> {doctor.registrationNumber} · {doctor.registrationCouncil}, {doctor.registrationYear} · {doctor.registrationStatus}</p>
                  <p>{doctor.description}</p>
                  <p className="mb-0"><strong>Experience:</strong> {doctor.experience}</p>
                </div>
              </div>
            </div>

            <div className="row gy-30 mt-10">
              <div className="col-xxl-6 col-xl-6 col-lg-6">
                <div className="about-content p-30 rounded-xl border border-[#e5e7eb] bg-white">
                  <h4 className="mb-20">Clinical Interests</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    {doctor.expertise.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="col-xxl-6 col-xl-6 col-lg-6">
                <div className="about-content p-30 rounded-xl border border-[#e5e7eb] bg-white">
                  <h4 className="mb-20">Education & Practice Location</h4>
                  <ul className="list-disc pl-5 space-y-1 mb-20">
                    {doctor.education.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <ul className="list-disc pl-5 space-y-1">
                    {doctor.locations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Newsletter />
      </main>
    </PageShell>
  );
}
