import { Mail } from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { Eyebrow } from "@/components/site/eyebrow";
import { LinkedInIcon } from "@/components/site/icons";
import { MaskLines } from "@/components/site/mask-lines";
import { MasksHeaderEyebrow } from "@/components/site/section-eyebrow";
import { Reveal } from "@/components/site/reveal";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * `variant="home"` is the numbered section on the home page;
 * `variant="page"` is the body of /contact (plain eyebrow, larger heading).
 */
export function ContactSection({
  variant = "home",
}: {
  variant?: "home" | "page";
}) {
  const isPage = variant === "page";

  return (
    <section id="contact" className="section bg-paper">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            {isPage ? (
              <Eyebrow>Get in touch</Eyebrow>
            ) : (
              <MasksHeaderEyebrow number="06">Get in touch</MasksHeaderEyebrow>
            )}
          </Reveal>

          <MaskLines
            as="h2"
            delay={0.1}
            lines={[
              "Questions, ideas,",
              <em key="accent">or just hello.</em>,
            ]}
            className={cn(
              "mt-5 font-serif text-4xl leading-[1.05] tracking-tight text-navy sm:text-5xl",
              isPage ? "lg:text-6xl" : "lg:text-[3.5rem]",
            )}
          />

          <div>
            <Reveal delay={0.18}>
              <p className="mt-6 max-w-md text-ink/70">
                Whether you&rsquo;re figuring out your first internship or want
                to collaborate, write to me. If you&rsquo;re the first lawyer in
                your family, I&rsquo;d especially like to hear from you.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 space-y-4 border-t border-navy/10 pt-8">
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 break-all text-navy hover:text-brass-deep"
                >
                  <Mail
                    aria-hidden="true"
                    className="size-4 shrink-0 text-brass-deep"
                  />
                  {SITE.email}
                </a>

                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-navy hover:text-brass-deep"
                >
                  <LinkedInIcon className="size-4 text-brass-deep" />
                  Connect on LinkedIn
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.12} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
