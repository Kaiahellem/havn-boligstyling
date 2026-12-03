import HomeAbout from "@/components/HomeAbout";
import HomeContact from "@/components/HomeContact";
import InstagramFeed from "@/components/InstagramFeed";
import ScrollHero from "@/components/ScrollHero";
import ServicesGrid from "@/components/ServicesGrid";
import WhyStyling from "@/components/WhyStyling";
import ScrollDepthTracker from "@/components/analytics/ScrollDepthTracker";
import { getForside, getKontaktinfo, getProjects, getTjenester } from "@/sanity/lib/queries";
import { getInstagramPosts } from "@/lib/instagram";
import { placeholderPhotos } from "@/lib/placeholderPhotos";
import { buildLocalBusinessJsonLd } from "@/lib/seo";

export default async function HomePage() {
  const [forside, kontaktinfo, projects, tjenester, instagramPosts] = await Promise.all([
    getForside(),
    getKontaktinfo(),
    getProjects(),
    getTjenester(),
    getInstagramPosts(9),
  ]);

  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "";
  const instagramUrl = kontaktinfo.instagramUrl ?? process.env.NEXT_PUBLIC_INSTAGRAM_URL;

  const heroImage = forside.heroImage ?? placeholderPhotos[0];
  const heroHeading = forside.heroHeading ?? "Styling som løfter boligen";
  const whyStyleLabel = forside.whyStyleLabel ?? "Hvorfor style?";
  const whyStyleHeading = forside.whyStyleHeading ?? "Derfor lønner det seg å style boligen";
  const whyStyleIntro = forside.whyStyleIntro ?? "Ved salg eller utleie er førsteinntrykket alt. En godt stylet bolig hjelper kjøpere og leietakere til å se seg selv bo der – noe rå eller rotete rom sjelden klarer.";
  const defaultReasons = [
    { title: "Bedre bilder", body: "Stylede rom fotograferer vesentlig bedre, og gode bilder er det som får folk til å klikke seg inn på annonsen." },
    { title: "Flere på visning", body: "Et innbydende og gjennomtenkt hjem trekker flere interesserte til visning." },
    { title: "Sterkere førsteinntrykk", body: "Kjøpere og leietakere bestemmer seg raskt – styling sikrer at det første inntrykket er det rette." },
  ];
  const whyStyleReasons = forside.whyStyleReasons && forside.whyStyleReasons.length > 0
    ? forside.whyStyleReasons
    : defaultReasons;

  const aboutHeading = forside.aboutHeading ?? "Om meg";
  const aboutImage = forside.aboutImage ?? "/martyportrett.png";
  const aboutBody1 = forside.aboutBody1 ?? "HAVN Boligstyling ble startet med en enkel visjon: å hjelpe folk å skape hjem som speiler hvem de er. Vi tror på at hvert rom har potensial til å bli et sted du virkelig trives – uansett størrelse eller budsjett.";
  const aboutBody2 = forside.aboutBody2 ?? "Med erfaring fra boligstyling, innredning og salg/utleie, kombinerer vi estetikk med funksjon for å levere resultater du blir fornøyd med.";
  const aboutLinkText = forside.aboutLinkText ?? "Les mer om hvordan jeg jobber";
  const services = tjenester.length > 0
    ? tjenester.slice(0, 3).map((t, i) => ({ title: t.title, body: t.shortDescription ?? "", slug: t.slug, image: t.heroImage ?? placeholderPhotos[(i + 2) % placeholderPhotos.length] }))
    : [
        { title: "Fullstyling", body: "Hele boligen fra A til Å – et helhetlig uttrykk i hvert rom.", slug: "fullstyling", image: placeholderPhotos[2] },
        { title: "Delstyling", body: "Utvalgte rom stylet med samme kvalitet – uten full prosess.", slug: "delstyling", image: placeholderPhotos[3] },
        { title: "Veiledning", body: "Konkrete råd og veiledning, rom for rom – uten full styling.", slug: "veiledning", image: placeholderPhotos[4] },
      ];

  const placeholderSamples = [
    { _id: "placeholder-1", title: "Villa Bygdøy", image: placeholderPhotos[0], description: "Full boligstyling før salg.", service: "Fullstyling" },
    { _id: "placeholder-2", title: "Leilighet Grünerløkka", image: placeholderPhotos[1], description: "Veiledning og møblering.", service: "Veiledning" },
    { _id: "placeholder-3", title: "Utleiebolig Frogner", image: placeholderPhotos[2], description: "Delstyling for korttidsutleie.", service: "Delstyling" },
    { _id: "placeholder-4", title: "Rekkehus Nordstrand", image: placeholderPhotos[3], description: "Full boligstyling før salg.", service: "Fullstyling" },
    { _id: "placeholder-5", title: "Leilighet Majorstuen", image: placeholderPhotos[4], description: "Veiledning og møblering.", service: "Veiledning" },
    { _id: "placeholder-6", title: "Enebolig Nesodden", image: placeholderPhotos[5], description: "Delstyling for korttidsutleie.", service: "Delstyling" },
    { _id: "placeholder-7", title: "Loft Sagene", image: placeholderPhotos[0], description: "Full boligstyling før salg.", service: "Fullstyling" },
    { _id: "placeholder-8", title: "Villa Ullern", image: placeholderPhotos[1], description: "Veiledning og møblering.", service: "Veiledning" },
    { _id: "placeholder-9", title: "Leilighet Frogner", image: placeholderPhotos[2], description: "Delstyling for korttidsutleie.", service: "Delstyling" },
  ];

  // Pad with placeholders whenever there aren't yet enough real projects to
  // fill all three rows of the Instagram-section grid, instead of dropping
  // to just whatever handful of real projects exist.
  const workSamples = projects.length >= 9
    ? projects.slice(0, 9)
    : [...projects, ...placeholderSamples].slice(0, 9);

  return (
    <div className="bg-paper pt-[70px]">
      <script
        type="application/ld+json"
        // JSON.stringify output is safe here apart from "<", which is escaped
        // so a value from Sanity can never close the script tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildLocalBusinessJsonLd({ epost: kontaktinfo.epost, telefon: kontaktinfo.telefon, instagramUrl })
          ).replace(/</g, "\\u003c"),
        }}
      />
      <ScrollDepthTracker />

      {/* ── HERO ── */}
      <ScrollHero image={heroImage} heading={heroHeading} />

      {/* ── SERVICES ── */}
      <section className="mx-auto w-full max-w-[1280px] px-6 pt-16 pb-16 sm:px-10 sm:pt-20 sm:pb-20 lg:px-16">
        <ServicesGrid services={services} />
      </section>

      {/* ── WHY STYLING ── */}
      <WhyStyling label={whyStyleLabel} heading={whyStyleHeading} intro={whyStyleIntro} reasons={whyStyleReasons} />

      {/* ── INSTAGRAM ── */}
      <InstagramFeed
        posts={instagramPosts}
        instagramUrl={instagramUrl}
        logoUrl={process.env.NEXT_PUBLIC_LOGO_URL}
        fallbackProjects={workSamples}
      />

      {/* ── ABOUT ── */}
      <HomeAbout
        heading={aboutHeading}
        aboutImage={aboutImage}
        bodyText1={aboutBody1}
        bodyText2={aboutBody2}
        linkText={aboutLinkText}
      />

      {/* ── CONTACT ── */}
      <HomeContact
        label={kontaktinfo.kontaktLabel ?? "Kontakt"}
        heading={kontaktinfo.kontaktHeading ?? "La oss ta en prat!"}
        intro={kontaktinfo.kontaktIntro ?? "Ønsker du en befaring eller har du spørsmål? Fyll ut skjemaet, så tar vi kontakt så snart vi kan."}
        epost={kontaktinfo.epost}
        telefon={kontaktinfo.telefon}
        omrade={kontaktinfo.omrade ?? "Oslo, Norge"}
        instagramUrl={instagramUrl}
        formspreeId={formspreeId}
      />

    </div>
  );
}
