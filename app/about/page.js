import InquiryForm from "../../components/InquiryForm.jsx";

export const metadata = {
  title: "Plan Your Trip — About",
  description:
    "Travel tips for Sri Lanka — a classic route from Colombo to Mirissa — plus an inquiry form to help plan your trip."
};

export default function AboutPage() {
  return (
    <section id="about" className="page-enter mx-auto max-w-[1100px] px-6 py-12">
      <h1 className="mb-6 border-l-[6px] border-ocean pl-[14px] text-[1.8rem] font-bold">
        Plan your trip
      </h1>
      <p className="mb-6 max-w-[820px] font-sinhala leading-[1.8] text-muted dark:text-[#A9C6BE]">
        Sri Lanka is easy to travel. A classic route is: Colombo → Sigiriya → Kandy →
        Nuwara Eliya → Ella → Yala → Galle → Mirissa. Carry light clothes, sun
        protection, and a little cash for tea and markets. The island is warm all year,
        best visited January to April on the south and west coasts.
      </p>

      <InquiryForm />
    </section>
  );
}