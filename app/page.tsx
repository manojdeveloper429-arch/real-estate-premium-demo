"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BedDouble,
  Building2,
  Check,
  ChevronDown,
  Home,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Square,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

type Property = {
  id: number;
  name: string;
  location: string;
  type: string;
  price: string;
  priceValue: number;
  beds: number;
  baths: number;
  area: string;
  category: string;
  image: string;
};

const properties: Property[] = [
  {
    id: 1,
    name: "The Aranya Residence",
    location: "Golf Course Road, Gurugram",
    type: "Private Residence",
    price: "₹4.85 Cr",
    priceValue: 4.85,
    beds: 4,
    baths: 4,
    area: "3,420 sq ft",
    category: "Villa",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 2,
    name: "Maison No. 07",
    location: "Juhu, Mumbai",
    type: "Luxury Apartment",
    price: "₹7.20 Cr",
    priceValue: 7.2,
    beds: 3,
    baths: 3,
    area: "2,180 sq ft",
    category: "Apartment",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 3,
    name: "The Palm Estate",
    location: "Whitefield, Bengaluru",
    type: "Private Villa",
    price: "₹6.40 Cr",
    priceValue: 6.4,
    beds: 5,
    baths: 5,
    area: "4,850 sq ft",
    category: "Villa",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 4,
    name: "Casa Aurelia",
    location: "Bandra West, Mumbai",
    type: "Penthouse",
    price: "₹12.50 Cr",
    priceValue: 12.5,
    beds: 4,
    baths: 5,
    area: "5,200 sq ft",
    category: "Penthouse",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 5,
    name: "The Willow House",
    location: "Golf Course Extension, Gurugram",
    type: "Contemporary Villa",
    price: "₹5.75 Cr",
    priceValue: 5.75,
    beds: 4,
    baths: 4,
    area: "3,900 sq ft",
    category: "Villa",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 6,
    name: "Noir Penthouse",
    location: "Lower Parel, Mumbai",
    type: "Sky Residence",
    price: "₹15.80 Cr",
    priceValue: 15.8,
    beds: 5,
    baths: 6,
    area: "6,100 sq ft",
    category: "Penthouse",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1800&q=90",
  },
];

const amenities = [
  "Private Pool",
  "Smart Home",
  "Private Parking",
  "24/7 Security",
  "Clubhouse",
  "Fitness Studio",
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedProperty, setSelectedProperty] =
    useState<Property | null>(null);

  const filteredProperties = properties.filter((property) => {
    const matchesCategory =
      category === "All" || property.category === category;

    const matchesSearch =
      property.name.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const whatsapp =
    "https://wa.me/919999999999?text=Hello%20V%C3%89RA%20Estates%2C%20I%27m%20interested%20in%20a%20property.";

  return (
    <main className="overflow-hidden bg-[#f2f0eb] text-[#1c1b19]">
      {/* NAVIGATION */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/25 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <a
            href="#"
            className="font-serif text-2xl tracking-[0.25em]"
          >
            VÉRA
          </a>

          <nav className="hidden items-center gap-9 text-[10px] uppercase tracking-[0.3em] text-white/75 md:flex">
            <a href="#properties" className="transition hover:text-white">
              Properties
            </a>

            <a href="#story" className="transition hover:text-white">
              Philosophy
            </a>

            <a href="#services" className="transition hover:text-white">
              Services
            </a>

            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden border border-white/30 px-5 py-3 text-[9px] uppercase tracking-[0.25em] transition hover:bg-white hover:text-black sm:block"
            >
              Find a Home
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden"
              aria-label="Open menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#171614] px-6 py-8 md:hidden">
            <div className="flex flex-col gap-6 text-xs uppercase tracking-[0.25em]">
              <a href="#properties" onClick={() => setMenuOpen(false)}>
                Properties
              </a>

              <a href="#story" onClick={() => setMenuOpen(false)}>
                Philosophy
              </a>

              <a href="#services" onClick={() => setMenuOpen(false)}>
                Services
              </a>

              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-black text-white">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2400&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/25" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-44 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.25 }}
          >
            <div className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.45em] text-[#d7c49c]">
              <span className="h-px w-8 bg-[#d7c49c]" />
              Luxury Real Estate · India
            </div>

            <h1 className="max-w-6xl font-serif text-6xl font-light leading-[0.88] tracking-[-0.04em] sm:text-8xl lg:text-[9rem]">
              Find a place
              <br />
              <i>worth coming home to.</i>
            </h1>

            <div className="mt-10 flex max-w-2xl items-end justify-between border-t border-white/20 pt-6">
              <p className="max-w-md text-sm leading-7 text-white/60">
                Exceptional residences selected for people who expect more
                from the places they live.
              </p>

              <a
                href="#properties"
                className="hidden items-center gap-4 text-[9px] uppercase tracking-[0.3em] sm:flex"
              >
                Explore
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30">
                  <ArrowDown size={15} />
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* HERO SEARCH */}
        <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/15 bg-black/60 backdrop-blur-xl">
          <div className="mx-auto grid max-w-7xl md:grid-cols-[1.4fr_1fr_1fr_auto]">
            <div className="flex items-center gap-4 border-b border-white/10 px-6 py-5 md:border-b-0 md:border-r">
              <Search size={17} />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search location or property"
                className="w-full bg-transparent text-sm outline-none placeholder:text-white/35"
              />
            </div>

            <div className="flex items-center gap-4 border-b border-white/10 px-6 py-5 md:border-b-0 md:border-r">
              <Home size={17} />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-transparent text-xs outline-none"
              >
                <option className="text-black" value="All">
                  All Properties
                </option>

                <option className="text-black" value="Villa">
                  Villas
                </option>

                <option className="text-black" value="Apartment">
                  Apartments
                </option>

                <option className="text-black" value="Penthouse">
                  Penthouses
                </option>
              </select>
            </div>

            <div className="hidden items-center gap-4 border-r border-white/10 px-6 py-5 lg:flex">
              <Building2 size={17} />

              <span className="text-xs text-white/55">
                Curated Collection
              </span>
            </div>

            <a
              href="#properties"
              className="flex items-center justify-center bg-[#d7c49c] px-8 py-5 text-[9px] uppercase tracking-[0.3em] text-black transition hover:bg-white"
            >
              Search
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section id="story" className="px-6 py-28 lg:px-10 lg:py-40">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-[#92784b]">
              Our Philosophy
            </p>

            <h2 className="font-serif text-5xl font-light leading-tight sm:text-7xl">
              Property is
              <br />
              <i>personal.</i>
            </h2>
          </div>

          <div className="lg:pt-14">
            <p className="max-w-xl text-base leading-8 text-black/55">
              We believe finding a home should feel less like searching
              through listings and more like discovering a place that already
              feels like yours.
            </p>

            <p className="mt-6 max-w-xl text-base leading-8 text-black/45">
              Our collection focuses on exceptional architecture, considered
              interiors, prime locations and residences with a story.
            </p>

            <div className="mt-10 flex gap-10 border-t border-black/10 pt-7">
              <div>
                <p className="font-serif text-4xl">48</p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-black/40">
                  Residences
                </p>
              </div>

              <div>
                <p className="font-serif text-4xl">12</p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-black/40">
                  Cities
                </p>
              </div>

              <div>
                <p className="font-serif text-4xl">09</p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-black/40">
                  Years
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTIES */}
      <section
        id="properties"
        className="bg-[#171614] px-6 py-28 text-white lg:px-10 lg:py-40"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-[#d7c49c]">
                Selected residences
              </p>

              <h2 className="font-serif text-5xl sm:text-6xl">
                Featured <i>Properties.</i>
              </h2>
            </div>

            <p className="text-[9px] uppercase tracking-[0.25em] text-white/30">
              {filteredProperties.length} RESIDENCES FOUND
            </p>
          </div>

          {/* FILTERS */}
          <div className="mb-10 flex flex-wrap gap-3">
            {["All", "Villa", "Apartment", "Penthouse"].map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`border px-5 py-3 text-[9px] uppercase tracking-[0.25em] transition ${
                  category === item
                    ? "border-[#d7c49c] bg-[#d7c49c] text-black"
                    : "border-white/15 text-white/55 hover:border-white/40 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {filteredProperties.length === 0 ? (
            <div className="border border-white/10 py-24 text-center">
              <p className="font-serif text-3xl">No residences found.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
                className="mt-5 text-[9px] uppercase tracking-[0.25em] text-[#d7c49c]"
              >
                Reset search
              </button>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {filteredProperties.map((property, index) => (
                <motion.article
                  key={property.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group"
                >
                  <button
                    onClick={() => setSelectedProperty(property)}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-[1.25] overflow-hidden">
                      <img
                        src={property.image}
                        alt={property.name}
                        className="h-full w-full object-cover transition duration-1000 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                      <span className="absolute left-5 top-5 border border-white/25 bg-black/20 px-4 py-2 text-[8px] uppercase tracking-[0.25em] backdrop-blur">
                        For Sale
                      </span>

                      <span className="absolute right-5 top-5 text-sm">
                        {property.price}
                      </span>

                      <div className="absolute bottom-6 left-6 right-6">
                        <p className="text-[9px] uppercase tracking-[0.25em] text-[#d7c49c]">
                          {property.type}
                        </p>

                        <h3 className="mt-2 font-serif text-3xl sm:text-4xl">
                          {property.name}
                        </h3>

                        <p className="mt-2 flex items-center gap-2 text-xs text-white/60">
                          <MapPin size={13} />
                          {property.location}
                        </p>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center justify-between border-b border-white/10 py-5">
                    <div className="flex gap-5 text-[9px] uppercase tracking-[0.15em] text-white/45">
                      <span className="flex items-center gap-2">
                        <BedDouble size={14} />
                        {property.beds} Beds
                      </span>

                      <span className="flex items-center gap-2">
                        <Square size={13} />
                        {property.area}
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedProperty(property)}
                      className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#d7c49c]"
                    >
                      View property
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FEATURE PROPERTY */}
      <section className="px-6 py-28 lg:px-10 lg:py-40">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="relative aspect-[1.1] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=90"
                alt="Luxury residence interior"
                className="h-full w-full object-cover transition duration-1000 hover:scale-105"
              />

              <div className="absolute bottom-6 left-6 border border-white/20 bg-black/45 px-5 py-4 text-white backdrop-blur">
                <p className="text-[8px] uppercase tracking-[0.3em] text-white/50">
                  Featured residence
                </p>

                <p className="mt-1 font-serif text-xl">
                  The Aranya Residence
                </p>
              </div>
            </div>

            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-[#92784b]">
                Designed for living
              </p>

              <h2 className="font-serif text-5xl leading-tight sm:text-6xl">
                Architecture
                <br />
                with a <i>sense of place.</i>
              </h2>

              <p className="mt-7 max-w-lg text-sm leading-8 text-black/50">
                Expansive proportions, natural materials and carefully framed
                views create a residence that feels connected to its
                surroundings.
              </p>

              <div className="mt-9 grid grid-cols-2 gap-5">
                {amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 border-b border-black/10 pb-4 text-xs"
                  >
                    <Check size={14} />
                    {amenity}
                  </div>
                ))}
              </div>

              <button
                onClick={() => setSelectedProperty(properties[0])}
                className="mt-10 inline-flex items-center gap-4 bg-[#1c1b19] px-7 py-4 text-[9px] uppercase tracking-[0.25em] text-white transition hover:bg-[#92784b]"
              >
                Discover residence
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="border-y border-black/10 bg-[#e5e0d7] px-6 py-28 lg:px-10 lg:py-36"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-[#92784b]">
              Beyond the property
            </p>

            <h2 className="font-serif text-5xl sm:text-6xl">
              A more <i>considered</i>
              <br />
              way to move.
            </h2>
          </div>

          <div className="grid gap-px bg-black/10 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Private Search",
                text: "Access a carefully selected collection based on your lifestyle, location and ambitions.",
              },
              {
                number: "02",
                title: "Expert Advisory",
                text: "From valuation to negotiation, our advisors guide every important decision.",
              },
              {
                number: "03",
                title: "Aftercare",
                text: "Our relationship continues beyond the keys with trusted partners and property support.",
              },
            ].map((service) => (
              <div
                key={service.number}
                className="bg-[#e5e0d7] p-8 lg:p-12"
              >
                <p className="text-[9px] tracking-[0.25em] text-[#92784b]">
                  {service.number}
                </p>

                <h3 className="mt-12 font-serif text-3xl">
                  {service.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-black/45">
                  {service.text}
                </p>

                <ArrowRight className="mt-12" size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-[#171614] px-6 py-28 text-white lg:px-10 lg:py-40">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-[#d7c49c]">
              Our destinations
            </p>

            <h2 className="font-serif text-5xl leading-tight sm:text-7xl">
              The right address
              <br />
              changes <i>everything.</i>
            </h2>

            <p className="mt-8 max-w-lg text-sm leading-8 text-white/45">
              From the energy of Mumbai to the quiet of Gurugram&apos;s golf
              district, we find homes in India&apos;s most sought-after
              neighbourhoods.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-y-5 text-[10px] uppercase tracking-[0.25em] text-white/55">
              <span>Mumbai</span>
              <span>Gurugram</span>
              <span>Bengaluru</span>
              <span>Delhi</span>
              <span>Goa</span>
              <span>Hyderabad</span>
            </div>
          </div>

          <div className="relative aspect-square overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90"
              alt="Luxury property"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/20" />

            <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-black/55 px-5 py-4 backdrop-blur">
              <MapPin size={15} />

              <span className="text-[9px] uppercase tracking-[0.25em]">
                India · Selected Locations
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* AGENT */}
      <section className="px-6 py-28 lg:px-10 lg:py-40">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[280px_1fr] md:items-center">
          <div className="aspect-[0.8] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=90"
              alt="VÉRA property advisor"
              className="h-full w-full object-cover grayscale"
            />
          </div>

          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-[#92784b]">
              Your property advisor
            </p>

            <h2 className="font-serif text-5xl leading-tight sm:text-6xl">
              Someone who
              <br />
              understands <i>your vision.</i>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-8 text-black/50">
              Our advisors combine local knowledge, market intelligence and a
              highly personal approach to help you make confident property
              decisions.
            </p>

            <p className="mt-8 font-serif text-2xl">
              Arjun Mehra
            </p>

            <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-black/35">
              Senior Property Advisor
            </p>

            <a
              href="tel:+919999999999"
              className="mt-8 inline-flex items-center gap-3 border-b border-black/20 pb-3 text-[9px] uppercase tracking-[0.25em]"
            >
              <Phone size={14} />
              Speak with Arjun
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT / LEAD CAPTURE */}
      <section
        id="contact"
        className="relative overflow-hidden bg-black px-6 py-28 text-white lg:px-10 lg:py-40"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2200&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative mx-auto max-w-5xl">
          <div className="text-center">
            <p className="mb-5 text-[10px] uppercase tracking-[0.45em] text-[#d7c49c]">
              Begin your search
            </p>

            <h2 className="font-serif text-6xl leading-none sm:text-8xl">
              Your next address
              <br />
              <i>starts here.</i>
            </h2>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert(
                "Thank you. Your property enquiry has been received."
              );
            }}
            className="mx-auto mt-16 max-w-2xl border border-white/15 bg-black/30 p-6 backdrop-blur-xl sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <input
                required
                placeholder="Your name"
                className="border-b border-white/15 bg-transparent px-2 py-4 text-sm outline-none placeholder:text-white/35 focus:border-[#d7c49c]"
              />

              <input
                required
                type="tel"
                placeholder="Phone number"
                className="border-b border-white/15 bg-transparent px-2 py-4 text-sm outline-none placeholder:text-white/35 focus:border-[#d7c49c]"
              />

              <input
                type="email"
                placeholder="Email address"
                className="border-b border-white/15 bg-transparent px-2 py-4 text-sm outline-none placeholder:text-white/35 focus:border-[#d7c49c]"
              />

              <select className="border-b border-white/15 bg-transparent px-2 py-4 text-sm text-white/60 outline-none focus:border-[#d7c49c]">
                <option className="text-black">
                  I&apos;m looking for...
                </option>

                <option className="text-black">
                  Villa
                </option>

                <option className="text-black">
                  Apartment
                </option>

                <option className="text-black">
                  Penthouse
                </option>
              </select>
            </div>

            <textarea
              rows={4}
              placeholder="Tell us what you're looking for..."
              className="mt-5 w-full resize-none border-b border-white/15 bg-transparent px-2 py-4 text-sm outline-none placeholder:text-white/35 focus:border-[#d7c49c]"
            />

            <button
              type="submit"
              className="mt-8 flex w-full items-center justify-center gap-3 bg-[#d7c49c] py-5 text-[9px] uppercase tracking-[0.3em] text-black transition hover:bg-white"
            >
              Request a private consultation
              <ArrowRight size={15} />
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#11100f] px-6 py-12 text-white lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3 md:items-center">
          <div>
            <p className="font-serif text-3xl tracking-[0.2em]">
              VÉRA
            </p>

            <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-white/25">
              Exceptional residences
            </p>
          </div>

          <div className="text-center text-xs text-white/30">
            Mumbai · Delhi · Gurugram · Bengaluru
          </div>

          <div className="flex justify-start gap-6 md:justify-end">
            <a
              href="mailto:hello@veraestates.com"
              className="text-[9px] uppercase tracking-[0.25em] text-white/40 hover:text-white"
            >
              Email
            </a>

            <a
              href={whatsapp}
              target="_blank"
              className="text-[9px] uppercase tracking-[0.25em] text-white/40 hover:text-white"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-[9px] uppercase tracking-[0.25em] text-white/20">
          © 2026 VÉRA Estates · Concept Website
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsapp}
        target="_blank"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-black shadow-2xl transition hover:scale-110"
      >
        <MessageCircle size={22} />
      </a>

      {/* PROPERTY MODAL */}
      {selectedProperty && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-5 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-auto bg-[#f2f0eb] text-[#1c1b19]"
          >
            <button
              onClick={() => setSelectedProperty(null)}
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center bg-black/70 text-white"
              aria-label="Close property"
            >
              <X size={18} />
            </button>

            <div className="grid lg:grid-cols-2">
              <div className="aspect-[0.9] min-h-[400px]">
                <img
                  src={selectedProperty.image}
                  alt={selectedProperty.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-8 sm:p-12">
                <p className="text-[9px] uppercase tracking-[0.3em] text-[#92784b]">
                  {selectedProperty.type}
                </p>

                <h3 className="mt-4 font-serif text-4xl sm:text-5xl">
                  {selectedProperty.name}
                </h3>

                <p className="mt-4 flex items-center gap-2 text-sm text-black/50">
                  <MapPin size={15} />
                  {selectedProperty.location}
                </p>

                <p className="mt-8 font-serif text-3xl">
                  {selectedProperty.price}
                </p>

                <div className="mt-8 grid grid-cols-3 border-y border-black/10 py-6">
                  <div>
                    <BedDouble size={17} />
                    <p className="mt-2 text-xs">
                      {selectedProperty.beds} Bedrooms
                    </p>
                  </div>

                  <div>
                    <Users size={17} />
                    <p className="mt-2 text-xs">
                      {selectedProperty.baths} Bathrooms
                    </p>
                  </div>

                  <div>
                    <Square size={17} />
                    <p className="mt-2 text-xs">
                      {selectedProperty.area}
                    </p>
                  </div>
                </div>

                <p className="mt-8 text-sm leading-7 text-black/50">
                  A meticulously designed residence offering privacy,
                  generous proportions and a refined contemporary lifestyle.
                </p>

                <div className="mt-8 space-y-3">
                  {["Private parking", "Smart home", "24/7 security"].map(
                    (item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 text-xs"
                      >
                        <Check size={14} />
                        {item}
                      </div>
                    )
                  )}
                </div>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsapp}
                    target="_blank"
                    className="flex flex-1 items-center justify-center gap-3 bg-[#1c1b19] px-6 py-4 text-[9px] uppercase tracking-[0.25em] text-white"
                  >
                    <MessageCircle size={15} />
                    Enquire on WhatsApp
                  </a>

                  <a
                    href="tel:+919999999999"
                    className="flex items-center justify-center gap-3 border border-black/15 px-6 py-4 text-[9px] uppercase tracking-[0.25em]"
                  >
                    <Phone size={15} />
                    Call
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
}