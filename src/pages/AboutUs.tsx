import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function AboutUs() {
  return (
    <div className="min-h-screen bg-[#1A120B] text-[#E5E5CB]">
      <Navbar />

      <main className="wh-shell py-10 md:py-12">
        <section className="wh-panel overflow-hidden">
          <div className="grid gap-10 px-6 py-10 md:grid-cols-[1.02fr_0.98fr] md:px-10 md:py-12">
            <div className="flex flex-col justify-center">
              <p className="wh-section-label mb-4">Our Story</p>
              <h1 className="wh-serif text-4xl leading-tight md:text-6xl">
                A sanctuary rooted in quiet care, natural beauty, and gentle restoration.
              </h1>
              <p className="mt-6 max-w-xl text-sm leading-8 text-[#E5E5CB]/72 md:text-base">
                Willow Haven was created for those who long for softness in a fast-moving world.
                Inspired by the calm of island air, warm light, and intentional living, our space
                invites rest, reflection, and renewal in their most beautiful form.
              </p>
            </div>

            <div className="overflow-hidden rounded-[30px] border border-[#D5CEA3]/15">
              <img
                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80"
                alt="Willow Haven about section"
                className="h-full min-h-[420px] w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-8 md:grid-cols-3">
          <article className="wh-card p-8">
            <p className="wh-section-label mb-3">Our Story</p>
            <h2 className="wh-serif text-3xl mb-4">Where It Began</h2>
            <p className="text-sm leading-8 text-[#E5E5CB]/72">
              Willow Haven began as a vision of a gentler kind of wellness, one that feels intimate,
              calming, and deeply restorative. Inspired by serene landscapes, slow mornings, and the
              quiet luxury of intentional spaces, it was created as a sanctuary for those seeking to
              reconnect with themselves.
            </p>
          </article>

          <article className="wh-card p-8">
            <p className="wh-section-label mb-3">Our Philosophy</p>
            <h2 className="wh-serif text-3xl mb-4">What We Believe</h2>
            <p className="text-sm leading-8 text-[#E5E5CB]/72">
              We believe wellness is not about urgency, perfection, or performance. It is about
              softness, balance, presence, and creating room to breathe. Every Willow Haven
              experience is shaped with this sense of ease and care.
            </p>
          </article>

          <article className="wh-card p-8">
            <p className="wh-section-label mb-3">Our Values</p>
            <h2 className="wh-serif text-3xl mb-4">What Guides Us</h2>
            <p className="text-sm leading-8 text-[#E5E5CB]/72">
              We value stillness, warmth, natural beauty, and thoughtful simplicity. Our approach
              honors rituals that feel grounding, spaces that feel peaceful, and care that feels personal.
            </p>
          </article>
        </section>

        <section className="mt-8 wh-divider px-6 py-8 text-center md:px-14">
          <p className="wh-serif mx-auto max-w-4xl text-2xl leading-relaxed md:text-4xl">
            Willow Haven is where quiet luxury meets rest, ritual, and renewal.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default AboutUs;