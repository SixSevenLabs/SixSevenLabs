import Header from "../components/Header";
import PrimaryButton from "../components/PrimaryButton";
import SecondaryButton from "../components/SecondaryButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-[52px]">
        {/* Hero Section */}
        <section id="about" className="min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-4.5rem)] lg:min-h-[calc(100vh-5rem)] flex items-center justify-center border-b-2 border-border px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 py-16 sm:py-20 md:py-24 lg:py-32">
          <div className="max-w-6xl mx-auto text-center w-full">
            <h1 className="font-mono text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold uppercase tracking-tighter mb-5 sm:mb-7 md:mb-9 lg:mb-10 leading-[0.9] select-none">
              67Labs
            </h1>
            <p className="font-mono text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-8 sm:mb-10 md:mb-12 lg:mb-16 max-w-3xl mx-auto leading-relaxed tracking-wide">
              Developer tools that ship fast. Build better products with our suite of APIs and integrations.
            </p>
            <div className="flex gap-3 sm:gap-5 justify-center flex-col sm:flex-row items-stretch sm:items-center max-w-md sm:max-w-none mx-auto">
              <PrimaryButton href="/login">Get Started</PrimaryButton>
              <SecondaryButton href="#docs">View Docs</SecondaryButton>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="services" className="min-h-screen flex items-center justify-center border-b-2 border-border px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 py-16 sm:py-20 md:py-24 lg:py-32 xl:py-40">
          <div className="max-w-7xl mx-auto w-full">
            <h2 className="font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold uppercase tracking-tighter mb-10 sm:mb-14 md:mb-18 lg:mb-22 xl:mb-24 text-center select-none">
              Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-7 lg:gap-8 xl:gap-10">
              {[
                { title: "Fast Integration", desc: "Simple APIs that integrate in minutes. Complete SDKs for all major platforms." },
                { title: "Developer First", desc: "Built by developers, for developers. Clean docs, clear examples, zero friction." },
                { title: "Scalable", desc: "From prototype to production. Handle millions of requests without breaking a sweat." }
              ].map((service) => (
                <div 
                  key={service.title}
                  className="border-2 border-border p-6 sm:p-8 md:p-9 lg:p-10 xl:p-12 hover:bg-foreground hover:text-background transition-all duration-300 group"
                >
                  <h3 className="font-mono text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl uppercase mb-4 sm:mb-5 md:mb-6 lg:mb-7 xl:mb-8 tracking-[0.15em] select-none leading-tight">{service.title}</h3>
                  <p className="font-mono text-xs sm:text-sm md:text-base leading-relaxed tracking-wide opacity-70 group-hover:opacity-100 transition-opacity">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="work" className="min-h-screen flex items-center justify-center border-b-2 border-border px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 py-16 sm:py-20 md:py-24 lg:py-32 xl:py-40">
          <div className="max-w-7xl mx-auto w-full">
            <h2 className="font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold uppercase tracking-tighter mb-10 sm:mb-14 md:mb-18 lg:mb-22 xl:mb-24 text-center select-none">
              Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-7 lg:gap-8 xl:gap-10">
              {[
                { num: "01", title: "Coming Soon", tag: "Q1 2025" },
                { num: "02", title: "Coming Soon", tag: "Q2 2025" },
                { num: "03", title: "Coming Soon", tag: "Q2 2025" },
                { num: "04", title: "Coming Soon", tag: "Q3 2025" }
              ].map((item) => (
                <div 
                  key={item.num}
                  className="aspect-video border-2 border-border bg-background-accent hover:bg-foreground hover:text-background transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-3 sm:gap-4 md:gap-5 lg:gap-6 p-6 sm:p-8 md:p-10 lg:p-12 group select-none"
                >
                  <span className="font-mono text-xs md:text-sm opacity-50 group-hover:opacity-100 tracking-[0.3em] transition-opacity">{item.num}</span>
                  <span className="font-mono text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight">{item.title}</span>
                  <span className="font-mono text-xs md:text-sm opacity-30 group-hover:opacity-60 tracking-[0.3em] transition-opacity">{item.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 py-16 sm:py-20 md:py-24 lg:py-32 xl:py-40">
          <div className="max-w-5xl mx-auto text-center w-full">
            <h2 className="font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold uppercase tracking-tighter mb-6 sm:mb-8 md:mb-10 lg:mb-12 select-none">
              Start Building
            </h2>
            <p className="font-mono text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-10 sm:mb-12 md:mb-16 lg:mb-20 leading-relaxed tracking-wide max-w-3xl mx-auto">
              Join developers building the next generation of products. Get early access to our beta.
            </p>
            <div className="flex justify-center">
              <PrimaryButton href="mailto:hello@67labs.com">
                Request Access
              </PrimaryButton>
            </div>
        </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-border px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 py-8 sm:py-10 md:py-12 lg:py-16 select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8 md:gap-10">
          <div className="font-[family-name:var(--font-major-mono-display)] text-lg sm:text-xl md:text-2xl lg:text-3xl tracking-tight">
            67Labs
          </div>
          <div className="flex gap-6 sm:gap-8 md:gap-10 lg:gap-12 flex-wrap justify-center">
            <a href="#" className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] hover:underline underline-offset-4 transition-all duration-200">Twitter</a>
            <a href="#" className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] hover:underline underline-offset-4 transition-all duration-200">GitHub</a>
            <a href="#" className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] hover:underline underline-offset-4 transition-all duration-200">LinkedIn</a>
          </div>
          <p className="font-mono text-xs sm:text-sm tracking-wider opacity-60">© 2025 67Labs</p>
        </div>
      </footer>
    </div>
  );
}
