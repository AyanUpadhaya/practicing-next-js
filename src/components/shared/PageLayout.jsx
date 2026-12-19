

const PageLayout = ({ children }) => {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans ">
      <main className="flex flex-1 w-full flex-col items-center justify-between py-10 px-10 bg-white sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          {children}
        </div>
      </main>
    </div>
  );
};

export default PageLayout;
