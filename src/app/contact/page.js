import dynamic from "next/dynamic";

export const metadata = {
  title: "Contact",
  description: "Start a project with Infinoz — modern, interactive Contact and consultation page.",
};

const ContactPageClient = dynamic(() => import("./ContactPageClient"), { ssr: true });

export default function ContactPage() {
  return <ContactPageClient />;
}
