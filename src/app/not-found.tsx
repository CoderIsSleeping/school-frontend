import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHead } from "@/components/PageHead";

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <PageHead title="Page not found" intro="The page you're looking for doesn't exist or has been moved." tone="red" />
        <section className="page-body">
          <Link className="button solid" href="/">
            Go to the home page
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
