interface Props {
  children: React.ReactNode;
}
export default function MainLayout({ children }: Props) {
  return (
    <main
      className="min-h-screen py-8 px-4 bg-[url('/assets/images/background-mobile.png')] md:bg-[url('/assets/images/background-tablet.png')] lg: bg-[url('/assets/images/background-desktop.png')] bg-cover bg-bottom relative overflow-hidden
    "
    >
      <img
        src="/assets/images/pattern-squiggly-line-top.svg"
        className="absolute h-[45px] top-4 right-0 md:h-[100px] lg:h-[200px]"
      />

       <img
        src="/assets/images/pattern-circle.svg"
        className="absolute -top-4 -left-4 md:h-25 lg:h-50"
      />

      <img
        src="/assets/images/pattern-lines.svg"
        className="absolute pointer-events-none top-0 min-w-5xl inset-0"
      />

      <header className="flex justify-center mb-10 ">
        <img src="/assets/images/logo-full.svg" />
      </header>
      {children}
      <img
        src="/assets/images/pattern-squiggly-line-bottom-mobile-tablet.svg"
        className="absolute h-[220px] left-0 bottom-0 pointer-events-none"
      />
    </main>
  );
}
