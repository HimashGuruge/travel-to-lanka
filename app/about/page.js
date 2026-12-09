import InquiryForm from "../../components/InquiryForm.jsx";

export default function AboutPage() {
  return (
    <section id="about" className="page-enter mx-auto max-w-[1100px] px-6 py-12">
      <h2 className="mb-6 border-l-[6px] border-ocean pl-[14px] text-[1.8rem] font-bold">
        Plan your trip
      </h2>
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