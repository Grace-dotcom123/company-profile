import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const services = [
  {
    title: "Revitalizing Detox",
    subtitle: "A guided reset for body, mind, and spirit",
    price: "From IDR 8.500.000 / program",
    description:
      "A restorative detox experience designed to help the body gently release what it no longer needs while supporting clarity, lightness, and inner balance. The program includes nourishing meals, mindful movement, calming rituals, and wellness practices that encourage a deeper sense of renewal.",
    testimonial:
      "I left feeling lighter, clearer, and far more connected to myself. The experience felt gentle, beautiful, and deeply restorative.",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Retreat Experience",
    subtitle: "An immersive stay for rest and renewal",
    price: "From IDR 3.900.000 / night",
    description:
      "Our retreat experience is created for guests who want to step away from daily pressure and enter a slower, more nourishing rhythm. With serene surroundings, wellness rituals, mindful moments, and intentional rest, each stay is designed to restore softness, calm, and presence.",
    testimonial:
      "Every part of the retreat felt thoughtfully curated. It was peaceful, grounding, and exactly the kind of reset I needed.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Yoga",
    subtitle: "Movement for grounding, softness, and flow",
    price: "From IDR 250.000 / session",
    description:
      "Our yoga sessions invite you to reconnect with your breath, body, and inner stillness. Whether you are seeking energizing movement or a slower restorative flow, each class is held in a way that feels nurturing, mindful, and accessible.",
    testimonial:
      "The yoga sessions felt calm, intimate, and beautifully led. I walked away feeling both grounded and open.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Sound Healing",
    subtitle: "Vibrational healing for deep inner calm",
    price: "From IDR 350.000 / session",
    description:
      "Sound Healing at Willow Haven is designed to help quiet the mind and soften the nervous system through immersive frequencies and meditative stillness. Each session offers space to rest deeply, release tension, and return to a gentler inner rhythm.",
    testimonial:
      "It felt like my whole body finally exhaled. The sound healing was calming, emotional, and incredibly beautiful.",
    image:
      "https://images.unsplash.com/photo-1514119412350-e174d90d280e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Wellness & Healing",
    subtitle: "Holistic rituals for balance and wellbeing",
    price: "Custom experience",
    description:
      "This offering brings together carefully selected wellness practices to support emotional ease, physical relaxation, and overall harmony. It is ideal for guests seeking a more holistic experience of rest, mindful care, and personal renewal.",
    testimonial:
      "Everything felt intentional and deeply caring. It was more than wellness, it felt like a complete return to balance.",
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Spa Treatment",
    subtitle: "A soothing ritual of touch, warmth, and release",
    price: "From IDR 450.000 / treatment",
    description:
      "Our spa treatments are designed to soothe the body and quiet the mind through warm, restorative touch and a serene sensory atmosphere. From deeply relaxing bodywork to calming treatments that melt away tension, each session invites softness, comfort, and gentle renewal.",
    testimonial:
      "The treatment was incredibly calming and luxurious without feeling excessive. I felt cared for from beginning to end.",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80",
  },
];

function Services() {
  return (
    <div className="min-h-screen bg-[#1A120B] text-[#E5E5CB]">
      <Navbar />

      <main className="wh-shell py-10 md:py-12">
        <section className="wh-panel px-6 py-10 md:px-10 md:py-12">
          <p className="wh-section-label mb-4 text-center">Our Offerings</p>
          <h1 className="wh-serif text-center text-4xl leading-tight md:text-6xl">
            Wellness experiences shaped for rest, ritual, and renewal.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-8 text-[#E5E5CB]/72 md:text-base">
            Discover Willow Haven’s signature experiences, from detox and retreat stays
            to yoga, sound healing, holistic wellness, and spa rituals, all thoughtfully
            created to nurture calm, balance, and meaningful restoration.
          </p>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="wh-card">
              <img
                src={service.image}
                alt={service.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-7">
                <p className="wh-section-label mb-3">Signature Offering</p>

                <h2 className="wh-serif mb-3 text-3xl">
                  {service.title}
                </h2>

                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#D5CEA3]">
                  {service.subtitle}
                </p>

                <p className="mb-4 text-sm font-medium text-[#E5E5CB]">
                  {service.price}
                </p>

                <p className="mb-6 text-sm leading-8 text-[#E5E5CB]/72">
                  {service.description}
                </p>

                <div className="rounded-[18px] border border-[#D5CEA3]/12 bg-[#1A120B]/35 p-4">
                  <p className="text-sm italic leading-7 text-[#E5E5CB]/70">
                    “{service.testimonial}”
                  </p>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Services;