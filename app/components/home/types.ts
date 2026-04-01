export interface FeatureItem {
  icon: string;
  title: string;
  desc: string;
}

export interface AboutInfoItem {
  icon: string;
  title: string;
  desc: string;
}

export interface ServiceItem {
  img: string;
  icon: string;
  title: string;
}

export interface WhyItem {
  icon: string;
  title: string;
  n: string;
  active?: boolean;
}

export interface TestimonialItem {
  img: string;
  name: string;
  role: string;
}

export interface SkillItem {
  label: string;
  pct: string;
}

export interface TeamMember {
  img: string;
  name: string;
}

export interface BlogPost {
  slug: string;
  img: string;
  cat: string;
  title: string;
}
