export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  completedAt: string;
  status: string;
  summary: string;
  href: string;
  image: {
    alt: string;
    src: string;
  };
}
