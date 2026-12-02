import Image from "next/image";
import SelectedWork from "../components/SelectedWork";
import StoryGrid from "../components/StoryGrid";
import ContactSection from "../components/ContactSection";

export default function HomePage() {
  return (
    <>
      <section id="about" className="container about-section">
        <h1 className="about-heading">
          Journalism at the intersection of social justice
        </h1>

        <div className="about-portrait">
          <Image
            src="/images/portrait1.jpg"
            alt="Portrait of Julia Kim"
            fill
            priority
            sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 450px"
          />
        </div>

        <div className="about-bio">
          <p>
            I am Julia Kim, an undergraduate student at New York University
            studying Journalism and Gender & Sexuality Studies.
          </p>
          <p>
            Born and raised
            in Missouri, I am passionate about journalism at the intersection of
            social justice and writing stories that center the experiences of
            historically marginalized communities. I currently work as the
            Culture Editor for NYU’s independent student newspaper Washington
            Square News, where my reporting takes the form of long-form feature
            stories on social-political issues affecting the NYU and NYC
            communities, with an emphasis on covering the criminal legal system.
          </p>

          <p>
            <a href="#portfolio">View selected work →</a>
          </p>
        </div>
      </section>

      <section id="portfolio" className="container" aria-label="Portfolio">
        <SelectedWork />
        <StoryGrid />
      </section>

      <section id="contact" className="container">
        <ContactSection />
      </section>
    </>
  );
}
