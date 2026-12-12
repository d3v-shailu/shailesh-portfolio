import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import ContactForm from "@/components/contact-form";
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { profile } from "@/lib/data";

export default function Contact() {
  const rows = [
    { icon: MailIcon, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: PhoneIcon, label: "Phone / WhatsApp", value: profile.phone, href: profile.whatsapp },
    { icon: GitHubIcon, label: "GitHub", value: "github.com/d3v-shailu", href: profile.github },
    { icon: LinkedInIcon, label: "LinkedIn", value: "linkedin.com/in/shailesh-gond", href: profile.linkedin },
    { icon: PinIcon, label: "Location", value: profile.location, href: null },
  ];

  return (
    <section id="contact" className="section-pad">
      <div className="container-x">
        <SectionHeading
          kicker="08 · contact"
          title="Let's build something."
          desc={profile.availability}
        />

        <div className="grid gap-6 lg:grid-cols-[1fr,1.25fr]">
          <Reveal>
            <div className="glass glow-hover flex h-full flex-col justify-between gap-8 rounded-2xl p-7">
              <ul className="space-y-4">
                {rows.map((r) => (
                  <li key={r.label} className="flex items-center gap-3">
                    <span className="glass flex size-10 shrink-0 items-center justify-center rounded-xl text-cyan-600 dark:text-cyan-400">
                      <r.icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-widest txt-dim">{r.label}</p>
                      {r.href ? (
                        <a
                          href={r.href}
                          target={r.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="block truncate text-sm text-slate-800 transition-colors hover:text-cyan-600 dark:text-slate-100 dark:hover:text-cyan-300"
                        >
                          {r.value}
                        </a>
                      ) : (
                        <p className="text-sm text-slate-800 dark:text-slate-100">{r.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="glass rounded-xl px-4 py-3 font-mono text-xs leading-relaxed text-cyan-700 dark:text-cyan-300">
                ● {profile.availability}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="glass glow-hover h-full rounded-2xl p-7">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
