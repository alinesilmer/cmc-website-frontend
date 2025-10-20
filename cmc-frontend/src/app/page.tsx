import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import ServicesGrid from "@/components/ServicesGrid/ServicesGrid";
import DoctorReimbursement from "@/components/DoctorReimbursement/DoctorReimbursement";
import HealthServices from "@/components/HealthServices/HealthServices";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesGrid />
        <DoctorReimbursement />
        <HealthServices />
      </main>
      <Footer />
    </>
  );
}
