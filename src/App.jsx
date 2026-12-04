import { useCallback, useEffect, useState } from "react";
import { categories } from "./features/projects/projectData.js";
import HomePage from "./features/home/HomePage.jsx";
import AboutPage from "./features/about/AboutPage.jsx";
import ProjectListingPage from "./features/projects/ProjectListingPage.jsx";
import ProjectCategoryPage from "./features/projects/ProjectCategoryPage.jsx";
import ContactSection from "./features/contact/ContactSection.jsx";
import DonationModal from "./features/donations/DonationModal.jsx";
import SiteFooter from "./shared/layout/SiteFooter.jsx";
import SiteHeader from "./shared/layout/SiteHeader.jsx";

export default function App() {
  const route = window.location.pathname.split("/").pop().replace(/\.html$/, "");
  const category = categories.find((item) => item.page === route);
  const [donationOpen, setDonationOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  const openDonation = useCallback((name = "") => {
    setSelectedCategory(name);
    setDonationOpen(true);
  }, []);
  const closeDonation = useCallback(() => setDonationOpen(false), []);

  useEffect(() => {
    if (window.location.hash !== "#contact") return;

    window.requestAnimationFrame(() => {
      document.getElementById("contact")?.scrollIntoView({ block: "start" });
    });
  }, [route]);

  let page;
  let activePage;
  if (route === "about") {
    page = <AboutPage />;
    activePage = "about";
  } else if (route === "project") {
    page = <ProjectListingPage />;
    activePage = "project";
  } else if (category) {
    page = (
      <ProjectCategoryPage
        category={category}
        onOpenDonation={openDonation}
      />
    );
    activePage = "project";
  } else {
    page = (
      <>
        <HomePage />
        <ContactSection showSocialLinks />
      </>
    );
    activePage = "home";
  }

  const contactHref =
    activePage === "home" || category ? "#contact" : "/home#contact";

  return (
    <>
      <SiteHeader activePage={activePage} contactHref={contactHref} />
      {page}
      <SiteFooter />
      <DonationModal
        categories={categories}
        isOpen={donationOpen}
        onClose={closeDonation}
        selectedCategory={selectedCategory}
      />
    </>
  );
}
