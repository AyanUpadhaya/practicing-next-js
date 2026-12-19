import PageLayout from "@/components/shared/PageLayout";

export const metadata = {
  title: "Contact Page",
  description: "Programming hero next js learning app contact page",
};

const ContactPage = () => {
  return (
    <PageLayout>
      <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black">
        Contact Page
      </h1>
    </PageLayout>
  );
};

export default ContactPage;
