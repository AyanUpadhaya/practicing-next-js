import { Suspense } from "react";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const linkClass =
  "text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

const pagerBtnClass =
  "rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-800 transition hover:border-blue-700 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-slate-300 disabled:hover:text-slate-800";

const Section = ({ title, children }) => (
  <section className="border-slate-200 py-6 first:pt-0 last:pb-0 not-first:border-t">
    <h2 className="mb-3 text-base font-semibold text-slate-900">{title}</h2>
    <dl className="space-y-1">{children}</dl>
  </section>
);

const Field = ({ label, children }) => (
  <div className="grid gap-0 py-1 sm:grid-cols-[8.5rem_1fr] sm:gap-2">
    <dt className="text-slate-500">{label}</dt>
    <dd className="wrap-break text-slate-900">{children}</dd>
  </div>
);

const UserDetails = async ({ params }) => {
  const { id } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const user = await res.json();

  

  const { name, username, email, phone, website, address, company } = user;
  const { street, suite, city, zipcode, geo } = address;
  const mapUrl = `https://www.openstreetmap.org/?mlat=${geo.lat}&mlon=${geo.lng}#map=6/${geo.lat}/${geo.lng}`;

  return (
    <article className="mx-auto grid max-w-4xl overflow-hidden rounded-xl border border-slate-200 bg-white md:grid-cols-[260px_1fr]">
      <header className="bg-slate-900 px-6 py-8 text-center text-white">
        <div
          className="mx-auto mb-4 grid h-24 w-24 place-items-center rounded-full bg-blue-700 text-3xl font-semibold tracking-wide text-white"
          aria-hidden="true"
        >
          {getInitials(name)}
        </div>
        <h1 className="text-xl font-semibold leading-tight">{name}</h1>
        <p className="mt-1 text-slate-400">@{username}</p>
        <p className="mt-5 border-t border-slate-700 pt-5 text-sm text-slate-200">
          {company.name}
        </p>
      </header>

      <div className="p-5 md:px-8 md:py-6">
        <Section title="Contact">
          <Field label="Email">
            <a href={`mailto:${email}`} className={linkClass}>
              {email}
            </a>
          </Field>
          <Field label="Phone">
            <a
              href={`tel:${phone.replace(/\s*x.*$/, "")}`}
              className={linkClass}
            >
              {phone}
            </a>
          </Field>
          <Field label="Website">
            <a
              href={`https://${website}`}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {website}
            </a>
          </Field>
        </Section>

        <Section title="Address">
          <Field label="Street">
            {street}, {suite}
          </Field>
          <Field label="City">
            {city} {zipcode}
          </Field>
          <Field label="Coordinates">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {geo.lat}, {geo.lng} (view on map)
            </a>
          </Field>
        </Section>

        <Section title="Company">
          <Field label="Name">{company.name}</Field>
          <Field label="Catch phrase">{company.catchPhrase}</Field>
          <Field label="Focus">{company.bs}</Field>
        </Section>
      </div>
    </article>
  );
};

const UserPage = ({ params }) => (
  <Suspense
    fallback={
      <div
        role="status"
        className="w-full flex flex-col items-center justify-center border-4 border-gray-200 rounded-lg py-8 px-4 sm:px-6 lg:px-8"
      >
        Loading user ...
      </div>
    }
  >
    <UserDetails params={params} />
  </Suspense>
);

export default UserPage;
