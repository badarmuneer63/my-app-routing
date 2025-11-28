import Link from "next/link";

export default function Services() {
  return (
    <>
    <h5>All Services</h5>
    <p><Link href="/services/web-dev">Web Devolopment</Link></p>
    <p><Link href="/services/seo">SEO</Link></p>
    </>
  );
}