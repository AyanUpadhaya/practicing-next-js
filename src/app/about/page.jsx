import PageLayout from "@/components/shared/PageLayout";

export const metadata = {
  title: "About Page",
  description: "Programming hero next js learning app about page",
};


const AboutPage = () => {
  return (
    <PageLayout>
      <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black">
        About Page
      </h1>
    </PageLayout>
  );
};

export default AboutPage;
