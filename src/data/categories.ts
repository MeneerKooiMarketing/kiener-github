import bedden from "@/assets/images/cat-hoog-laag-bedden.webp";
import matrassen from "@/assets/images/cat-matrassen.webp";
import stoelen from "@/assets/images/cat-sta-op-stoelen.webp";
import fietsen from "@/assets/images/cat-aangepaste-fietsen.webp";
import rollators from "@/assets/images/cat-rollators.webp";
import rolstoelen from "@/assets/images/cat-rolstoelen.webp";
import scootmobielen from "@/assets/images/cat-scootmobielen.webp";
import trapliften from "@/assets/images/cat-trapliften.webp";
import labs from "@/assets/images/cat-kiener-labs.webp";

/** Een productcategorie op kiener.nl. */
export interface Category {
  /** Naam zoals op kiener.nl. */
  title: string;
  /** Pad van de categoriepagina op kiener.nl. */
  path: string;
  /** Korte, eigen omschrijving voor deze site. */
  text: string;
  /** Afbeelding van kiener.nl. */
  image: ImageMetadata;
  /** Alt-tekst van de afbeelding. */
  alt: string;
}

/** Alle categorieën, in dezelfde volgorde als op kiener.nl. */
export const CATEGORIES: Category[] = [
  {
    title: "Hoog-laag bedden",
    path: "/product-category/bedden/",
    text: "Een bed dat met je meebeweegt. Je zet het op de hoogte die prettig is om in en uit te stappen, en het ziet er gewoon uit als een mooi bed.",
    image: bedden,
    alt: "Hoog-laag bed van Kiener in een lichte slaapkamer",
  },
  {
    title: "Matrassen",
    path: "/product-category/matrassen/",
    text: "Goed liggen is de basis van een fijne dag. Ontdek matrassen die zacht aanvoelen en je lichaam de steun geven die het nodig heeft.",
    image: matrassen,
    alt: "Matras van Kiener",
  },
  {
    title: "Sta-op stoelen",
    path: "/product-category/sta-op-stoelen/",
    text: "Heerlijk wegzakken met een boek, en daarna zonder moeite weer opstaan. In een stoel die mooi staat in je woonkamer.",
    image: stoelen,
    alt: "Sta-op stoel van Kiener",
  },
  {
    title: "Aangepaste fietsen",
    path: "/product-category/fietsen-voor-senioren/",
    text: "Lekker blijven fietsen, ook als twee wielen niet meer zo vertrouwd voelen. Een driewieler of aangepaste fiets geeft je stabiliteit en vrijheid.",
    image: fietsen,
    alt: "Aangepaste driewieler van Kiener",
  },
  {
    title: "Rollators",
    path: "/product-category/rollators/",
    text: "Licht, stevig en stijlvol. Voor een ommetje door de buurt, een middag in de stad of een dag op pad.",
    image: rollators,
    alt: "Lichtgewicht rollator van Kiener",
  },
  {
    title: "Rolstoelen",
    path: "/product-category/rolstoelen/",
    text: "Handbewogen of elektrisch, en zo licht dat je hem makkelijk meeneemt. Zodat je kunt blijven gaan waar je wilt.",
    image: rolstoelen,
    alt: "Rolstoel van Kiener",
  },
  {
    title: "Scootmobielen",
    path: "/product-category/scootmobielen/",
    text: "Zelf boodschappen doen, op visite of een tochtje door het bos. Met een scootmobiel bepaal jij waar je heen gaat.",
    image: scootmobielen,
    alt: "Scootmobiel op een bospad",
  },
  {
    title: "Trapliften",
    path: "/product-category/trapliften/",
    text: "Je hele huis blijft bereikbaar. Zo woon je met een gerust gevoel in het huis waar je je thuis voelt.",
    image: trapliften,
    alt: "Traplift in een woning",
  },
  {
    title: "Kiener Labs",
    path: "/product-category/kienerlabs/",
    text: "Slimme nieuwe ideeën die we zelf uitproberen en ontwikkelen. Benieuwd wat er nu klaarstaat?",
    image: labs,
    alt: "Kiener Labs",
  },
];
