import Image from "next/image";
import { ScrollEffects } from "@/components/scroll-effects";
import {
  FacebookIcon,
  InstagramIcon,
  YelpIcon,
} from "@/components/social-icons";
import { SiteNav } from "@/components/site-nav";
import { siteImages } from "@/data/site-assets";

const marqueeItems = [
  "Premium Fades",
  "Straight Razor Shaves",
  "Beard Sculpting",
  "Classic American Cuts",
  "Skin Fades",
  "Hot Towel Service",
];

const services = [
  {
    num: "01",
    name: "The Signature Fade",
    desc: "Our flagship cut. A seamless blend from skin to length, tailored to your bone structure and lifestyle.",
    price: "$35",
    delay: "",
    image: siteImages.services[0],
  },
  {
    num: "02",
    name: "Classic Cut & Style",
    desc: "Timeless American barbershop experience — scissor or clipper work, finished with precision styling.",
    price: "$30",
    delay: "reveal-d1",
    image: siteImages.services[1],
  },
  {
    num: "03",
    name: "Beard Sculpt",
    desc: "Define your edges. Shape, line-up, and condition your beard for a sharp, intentional look.",
    price: "$20",
    delay: "reveal-d2",
    image: siteImages.services[2],
  },
  {
    num: "04",
    name: "Straight Razor Shave",
    desc: "Hot towel, lather, and a straight razor — the classic ritual of the gentleman's shave.",
    price: "$40",
    delay: "",
    image: siteImages.services[3],
  },
  {
    num: "05",
    name: "Cut + Beard Combo",
    desc: "The full treatment. A fresh cut paired with a clean beard sculpt for a complete transformation.",
    price: "$50",
    delay: "reveal-d1",
    image: siteImages.services[4],
  },
  {
    num: "06",
    name: "Kids Cut",
    desc: "A patient, professional approach to your child's first or hundredth barbershop visit.",
    price: "$22",
    delay: "reveal-d2",
    image: siteImages.services[5],
  },
];

const team = [
  {
    name: "Darius Mills",
    role: "Master Barber · Founder",
    spec: "Skin fades, Afro-textured hair, precision line-ups",
    delay: "",
    image: siteImages.team[0],
  },
  {
    name: "Jordan Reyes",
    role: "Senior Barber",
    spec: "Classic cuts, pompadours, straight razor shaves",
    delay: "reveal-d1",
    image: siteImages.team[1],
  },
  {
    name: "Marcus Cole",
    role: "Senior Barber",
    spec: "Textured cuts, beard sculpting, modern styles",
    delay: "reveal-d2",
    image: siteImages.team[2],
  },
];

const testimonials = [
  {
    text: "Best fade in the city, hands down. I've been coming here for two years and every single cut is perfect. Darius really knows what he's doing.",
    name: "Marcus T.",
    delay: "",
  },
  {
    text: "The atmosphere alone is worth it. Clean, professional, great music. Jordan gave me exactly the classic cut I wanted — no guessing, just results.",
    name: "Tyler B.",
    delay: "reveal-d1",
  },
  {
    text: "Took my son here for his first real haircut. They were so patient with him. He left looking like a little gentleman. We're regulars now.",
    name: "Derrick W.",
    delay: "reveal-d2",
  },
];

const pillars = [
  { label: "Philosophy", val: "Craft Over Speed" },
  { label: "Standard", val: "Every Cut, Perfect" },
  { label: "Vibe", val: "Classic Meets Modern" },
  { label: "Community", val: "Built on Loyalty" },
];

export default function Home() {
  return (
    <>
      <ScrollEffects />

      <SiteNav />

      <section className="hero">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster={siteImages.heroPoster}
          aria-hidden="true"
        >
          <source src="/assets/videos/background.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content">
          <p className="hero-eyebrow">Est. 2018 · Premium Barbershop</p>
          <h1 className="hero-title">
            Where <em>craft</em>
            <br />
            meets
            <br />
            precision.
          </h1>
          <p className="hero-desc">
            The Fade District is your destination for elite grooming — where every
            cut is a statement, every fade a work of art.
          </p>
          <div className="hero-actions">
            <a href="#booking" className="btn-primary">
              Book Appointment
            </a>
            <a href="#services" className="btn-ghost">
              Our Services
            </a>
          </div>
        </div>
      </section>

      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-inner">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={`${item}-${i}`} className="marquee-item">
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="services" id="services">
        <div className="section-header">
          <div className="reveal">
            <p className="section-eyebrow">What We Offer</p>
            <h2 className="section-title">
              Services built
              <br />
              for the <em>modern</em> man.
            </h2>
          </div>
          <p className="section-subtitle reveal reveal-d1">
            From precision fades to classic American cuts — every service is a
            commitment to excellence, delivered by hands that know their craft.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <div
              key={service.num}
              className={`service-card ${service.delay}`}
            >
              <div className="service-image">
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
              </div>
              <div className="service-card-body">
                <p className="service-num">{service.num}</p>
                <h3 className="service-name">{service.name}</h3>
                <p className="service-desc">{service.desc}</p>
                <div className="service-price">
                  <span className="service-price-from">From</span>
                  <span className="service-price-val">{service.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-visual">
          <Image
            src={siteImages.about}
            alt="The Fade District barbershop interior"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            priority
          />
          <div className="about-photo-overlay" aria-hidden="true" />
          <div className="about-geo" />
          <div className="about-stripes" />
          <div className="about-visual-inner">
            <div className="about-seal">
              <div className="about-seal-text">
                The
                <br />
                <strong>
                  Fade
                  <br />
                  District
                </strong>
                Barbershop
              </div>
            </div>
          </div>
        </div>
        <div className="about-content">
          <p className="section-eyebrow reveal">Our Story</p>
          <h2
            className="section-title reveal reveal-d1"
            style={{ marginBottom: "1.5rem" }}
          >
            More than a cut.
            <br />
            It&apos;s a <em>culture.</em>
          </h2>
          <p className="about-body reveal reveal-d2">
            The Fade District was born from a simple belief: every man deserves
            to feel his best. We built a space where the traditions of American
            barbering meet modern precision — a place that feels like your
            neighborhood shop but performs like a luxury studio.
            <br />
            <br />
            We take pride in more than just the cut. It&apos;s the conversation,
            the consistency, the feeling of walking out knowing you look exactly
            how you want to look.
          </p>
          <div className="about-pillars reveal reveal-d3">
            {pillars.map((pillar) => (
              <div key={pillar.label}>
                <p className="pillar-label">{pillar.label}</p>
                <p className="pillar-val">{pillar.val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="team" id="team">
        <div className="section-header">
          <div className="reveal">
            <p className="section-eyebrow">The Barbers</p>
            <h2 className="section-title">
              Masters of
              <br />
              their <em>trade.</em>
            </h2>
          </div>
          <p className="section-subtitle reveal reveal-d1">
            Each of our barbers brings years of refined skill and a passion for
            the craft — your look is in expert hands.
          </p>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <div
              key={member.name}
              className={`team-card ${member.delay}`}
            >
              <div className="team-avatar">
                <Image
                  src={member.image.src}
                  alt={member.image.alt}
                  fill
                  sizes="88px"
                />
              </div>
              <h3 className="team-name">{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p className="team-spec">{member.spec}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="gallery" id="gallery">
        <div className="section-header">
          <div className="reveal">
            <p className="section-eyebrow">The Shop</p>
            <h2 className="section-title">
              Craft in
              <br />
              every <em>detail.</em>
            </h2>
          </div>
          <p className="section-subtitle reveal reveal-d1">
            Step inside The Fade District — where precision, atmosphere, and
            artistry come together in every appointment.
          </p>
        </div>
        <div className="gallery-grid">
          {siteImages.gallery.map((item) => (
            <div
              key={item.src}
              className={`gallery-item${item.tall ? " gallery-item-tall" : ""}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="testimonials" id="testimonials">
        <div className="tgeo" />
        <div className="section-header" style={{ marginBottom: 0 }}>
          <div className="reveal">
            <p className="section-eyebrow">Client Words</p>
            <h2 className="section-title">
              What they&apos;re
              <br />
              saying.
            </h2>
          </div>
        </div>
        <div className="testimonials-grid" style={{ marginTop: "4rem" }}>
          {testimonials.map((t) => (
            <div key={t.name} className={`tcard ${t.delay}`}>
              <p className="tcard-quote">&ldquo;</p>
              <p className="tcard-text">{t.text}</p>
              <p className="tcard-stars">★ ★ ★ ★ ★</p>
              <p className="tcard-name">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="booking" id="booking">
        <div className="booking-info">
          <p className="section-eyebrow reveal">Book Your Visit</p>
          <h2 className="reveal reveal-d1">
            Ready for your
            <br />
            best <em>look</em> yet?
          </h2>
          <p className="reveal reveal-d2">
            Fill out the form and we&apos;ll confirm your appointment within the
            hour. Walk-ins are welcome, but reservations are always given
            priority.
          </p>
          <div className="booking-visual">
            <Image
              src={siteImages.booking}
              alt="Premium barber chairs overlooking the ocean"
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
            />
          </div>
          <div className="hours-grid reveal reveal-d3">
            <span className="hours-day">Mon – Fri</span>
            <span className="hours-time">9:00 AM – 7:00 PM</span>
            <span className="hours-day">Saturday</span>
            <span className="hours-time">8:00 AM – 6:00 PM</span>
            <span className="hours-day">Sunday</span>
            <span className="hours-time">10:00 AM – 4:00 PM</span>
          </div>
        </div>
        <div className="booking-form">
          <h3>Reserve Your Seat</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input id="firstName" type="text" placeholder="John" />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input id="lastName" type="text" placeholder="Doe" />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input id="phone" type="tel" placeholder="(555) 000-0000" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="service">Service</label>
              <select id="service" defaultValue="Signature Fade">
                <option>Signature Fade</option>
                <option>Classic Cut</option>
                <option>Beard Sculpt</option>
                <option>Straight Razor Shave</option>
                <option>Cut + Beard Combo</option>
                <option>Kids Cut</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="barber">Preferred Barber</label>
              <select id="barber" defaultValue="No preference">
                <option>No preference</option>
                <option>Darius Mills</option>
                <option>Jordan Reyes</option>
                <option>Marcus Cole</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input id="date" type="date" />
            </div>
            <div className="form-group">
              <label htmlFor="time">Time</label>
              <select id="time" defaultValue="9:00 AM">
                <option>9:00 AM</option>
                <option>10:00 AM</option>
                <option>11:00 AM</option>
                <option>12:00 PM</option>
                <option>1:00 PM</option>
                <option>2:00 PM</option>
                <option>3:00 PM</option>
                <option>4:00 PM</option>
                <option>5:00 PM</option>
              </select>
            </div>
          </div>
          <button type="button" className="btn-book">
            Request Appointment
          </button>
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <div>
            <p className="footer-brand-name">
              The <span>Fade</span> District
            </p>
            <p className="footer-tagline">Where craft meets precision.</p>
            <div className="footer-social">
              <a
                href="https://www.instagram.com/the_fadedistrictbarbershop/"
                className="social-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon className="social-icon" />
              </a>
              <a
                href="#"
                className="social-btn"
                aria-label="Facebook"
                title="Facebook"
              >
                <FacebookIcon className="social-icon" />
              </a>
              <a
                href="#"
                className="social-btn"
                aria-label="Yelp"
                title="Yelp"
              >
                <YelpIcon className="social-icon" />
              </a>
            </div>
          </div>
          <div>
            <p className="footer-col-title">Navigate</p>
            <ul className="footer-links">
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#team">Our Barbers</a>
              </li>
              <li>
                <a href="#gallery">Gallery</a>
              </li>
              <li>
                <a href="#booking">Book Now</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="footer-col-title">Services</p>
            <ul className="footer-links">
              <li>
                <a href="#">Signature Fade</a>
              </li>
              <li>
                <a href="#">Classic Cut</a>
              </li>
              <li>
                <a href="#">Beard Sculpt</a>
              </li>
              <li>
                <a href="#">Straight Razor</a>
              </li>
              <li>
                <a href="#">Kids Cut</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="footer-col-title">Visit Us</p>
            <ul className="footer-links">
              <li>
                <a href="#">Mon–Fri: 9am–7pm</a>
              </li>
              <li>
                <a href="#">Saturday: 8am–6pm</a>
              </li>
              <li>
                <a href="#">Sunday: 10am–4pm</a>
              </li>
              <li>
                <a href="#">📍 Walk-ins Welcome</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">
            © 2026 The Fade District Barbershop, Powered By{" "}
            <a
              href="https://fadezy.rohtiqlabs.com/"
              className="footer-powered-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fadezy — opens in a new tab"
            >
              Fadezy
            </a>{" "}
            All rights reserved.
          </p>
          <p className="footer-address">
            Premium Grooming · American Barbershop
          </p>
        </div>
      </footer>
    </>
  );
}
