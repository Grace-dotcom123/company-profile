import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

type RandomUser = {
  name: {
    first: string;
    last: string;
  };
  email: string;
  picture: {
    large: string;
  };
  location: {
    country: string;
  };
};

const roles = [
  "Founder & Sanctuary Curator",
  "Wellness Ritual Guide",
  "Breathwork Facilitator",
  "Healing Experience Host",
  "Mindful Living Mentor",
  "Retreat Coordinator",
  "Holistic Wellness Guide",
  "Guest Care Specialist",
];

function Teams() {
  const [members, setMembers] = useState<RandomUser[]>([]);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getMembers = async () => {
      try {
        const response = await fetch("https://randomuser.me/api/?results=8");
        const data = await response.json();
        setMembers(data.results);
        setError(null);
      } catch (error) {
        console.error(error);
        setError("Failed to load the keepers of calm.");
      } finally {
        setIsPending(false);
      }
    };

    getMembers();
  }, []);

  return (
    <div className="min-h-screen bg-[#1A120B] text-[#E5E5CB]">
      <Navbar />

      <main className="wh-shell py-10 md:py-12">
        <section className="wh-panel px-6 py-10 md:px-10 md:py-12">
          <p className="wh-section-label mb-4 text-center">The People Behind Willow Haven</p>
          <h1 className="wh-serif text-center text-4xl leading-tight md:text-6xl">
            Our Keepers of Calm
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-8 text-[#E5E5CB]/72 md:text-base">
            Behind Willow Haven is a team devoted to creating experiences of softness,
            calm, and intentional care.
          </p>
        </section>

        {error && (
          <div className="mt-8 rounded-[22px] border border-red-400/20 bg-red-500/10 px-6 py-4 text-red-200">
            {error}
          </div>
        )}

        {isPending ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="wh-card p-6">
                <div className="mx-auto h-28 w-28 animate-pulse rounded-full bg-[#5a483d]" />
                <div className="mx-auto mt-5 h-6 w-2/3 animate-pulse rounded bg-[#5a483d]" />
                <div className="mx-auto mt-3 h-4 w-1/2 animate-pulse rounded bg-[#5a483d]" />
                <div className="mx-auto mt-5 h-4 w-full animate-pulse rounded bg-[#5a483d]" />
                <div className="mx-auto mt-2 h-4 w-5/6 animate-pulse rounded bg-[#5a483d]" />
              </div>
            ))}
          </div>
        ) : (
          <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((member, index) => (
              <article key={member.email} className="wh-card p-6 text-center">
                <img
                  src={member.picture.large}
                  alt={`${member.name.first} ${member.name.last}`}
                  className="mx-auto h-28 w-28 rounded-full object-cover border border-[#D5CEA3]/20"
                />

                <h2 className="wh-serif mt-5 text-2xl text-[#E5E5CB]">
                  {member.name.first} {member.name.last}
                </h2>

                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#D5CEA3]/72">
                  {roles[index % roles.length]}
                </p>

                <p className="mt-4 text-sm leading-7 text-[#E5E5CB]/70">
                  Based in {member.location.country}, devoted to creating gentle,
                  grounding experiences that support rest, healing, and mindful presence.
                </p>
              </article>
            ))}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Teams;