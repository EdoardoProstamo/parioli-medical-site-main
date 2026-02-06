export const SITE_CONFIG = {
  name: "Studio Medico Parioli",
  category: "Studio Medico",
  address: "Via Giovanni Antonelli, 47",
  cap: "00197",
  city: "Roma",
  province: "RM",
  country: "Italia",
  phone: "+39 06 808 2454",
  phoneDisplay: "06 808 2454",
  partitaIva: "DA INSERIRE",
  googleMapsUrl: "https://maps.google.com/?q=Via+Giovanni+Antonelli+47+Roma",
  googleReviewsUrl: "DA INSERIRE",
  hours: "DA INSERIRE",
};

export const SITE_THEME = {
  palette: "Premium Teal",
  heroStyle: "split layout testo sinistra / immagine destra",
  servicesStyle: "cards verticali con immagini",
  graphicElements: "ombre soft e stile card",
  gradientUsage: "solo su CTA",
  homepageOrder: "Hero → Servizi → Come lavoriamo → Recensioni → Contatti",
};

export const SERVICES = [
  {
    id: 1,
    title: "Visite Specialistiche",
    description: "Consulenze mediche specialistiche con professionisti qualificati per la diagnosi e il trattamento di diverse patologie.",
    image: "servizio1",
  },
  {
    id: 2,
    title: "Check-up e Prevenzione",
    description: "Programmi di screening e controlli periodici per monitorare il tuo stato di salute e prevenire l'insorgere di malattie.",
    image: "servizio2",
  },
  {
    id: 3,
    title: "Certificazioni Mediche",
    description: "Rilascio di certificati medici per attività sportive, lavorative e per uso legale con tempistiche rapide.",
    image: "servizio3",
  },
  {
    id: 4,
    title: "Consulenze Mediche",
    description: "Colloqui approfonditi per valutare il tuo stato di salute, analizzare sintomi e definire il percorso terapeutico più adatto.",
    image: "servizio4",
  },
  {
    id: 5,
    title: "Diagnostica di Base",
    description: "Esami diagnostici fondamentali per una valutazione accurata delle condizioni di salute del paziente.",
    image: "servizio5",
  },
];

export const REVIEWS = [
  {
    id: 1,
    author: "M. R.",
    rating: 5,
    text: "Personale gentile e competente. Ambiente pulito e accogliente. Tempi di attesa ridotti e grande professionalità.",
    date: "DA INSERIRE",
    source: "Google",
  },
  {
    id: 2,
    author: "A. P.",
    rating: 5,
    text: "Studio medico serio e affidabile. I medici sono molto preparati e disponibili. Consiglio vivamente.",
    date: "DA INSERIRE",
    source: "Google",
  },
  {
    id: 3,
    author: "Utente Google",
    rating: 5,
    text: "Ottima esperienza. Dalla prenotazione alla visita tutto è stato gestito in modo impeccabile. Tornerò sicuramente.",
    date: "DA INSERIRE",
    source: "Google",
  },
];

export const HOW_WE_WORK = [
  {
    step: 1,
    title: "Prenotazione",
    description: "Contattaci telefonicamente per fissare un appuntamento nell'orario più comodo per te.",
  },
  {
    step: 2,
    title: "Accoglienza",
    description: "Ti accogliamo in un ambiente confortevole e ti guidiamo attraverso ogni fase della visita.",
  },
  {
    step: 3,
    title: "Visita Medica",
    description: "I nostri specialisti ti dedicano tutto il tempo necessario per una valutazione accurata.",
  },
  {
    step: 4,
    title: "Follow-up",
    description: "Ti accompagniamo nel percorso di cura con controlli e assistenza continua.",
  },
];
