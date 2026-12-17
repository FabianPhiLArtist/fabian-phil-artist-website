import type { DubaiCopy } from '@/components/DubaiPage'
import { frArtistEntity } from './artist'
import { frWhatsapp } from './ui'

export const frDubaiSeo = {
  title: 'Art contemporain à Dubaï | Fabian PhiL, artiste pop à Dubaï',
  description:
    'Pop art qui bouge par Fabian PhiL, artiste français installé à Dubaï : portraits sur plexiglas superposé. À voir à la Noor Royal Gallery, Jumeirah 2, ou à l’atelier d’Umm Suqeim.',
  ogImageAlt: frArtistEntity.portraitCaption,
}

export const frDubaiCopy: DubaiCopy = {
  heading: 'Art contemporain à Dubaï',
  lead: 'Le pop art qui bouge, peint à Dubaï par l’artiste français Fabian PhiL.',
  intro:
    'Chaque œuvre est construite sur deux plaques de plexiglas superposées, la plaque avant peinte. Quand on passe devant, le portrait se décale et son expression change : aucune photo ne peut tout montrer. C’est pourquoi le mieux est de découvrir les œuvres en vrai, à Dubaï.',
  seeHeading: 'Où voir les œuvres à Dubaï',
  onShow: 'Exposé',
  galleryArea: 'Jumeirah 2, Dubaï',
  directions: 'Itinéraire',
  studio: 'Atelier',
  studioArea: 'Umm Suqeim 1, près d’Al Manara Road',
  studioNote: 'Dubaï · visites sur rendez-vous',
  studioWhatsapp: 'Visiter via WhatsApp',
  areaMap: 'Plan du quartier',
  worksHeading: 'Disponibles à Dubaï',
  allArtworks: 'Toutes les œuvres →',
  priceCopy: {
    priceOnRequest: 'Prix sur demande',
    sold: 'VENDU',
    priceFormat: '{amount} AED · ≈ {usd} USD',
    noorEnquire: 'À la Noor Royal Gallery · prix sur demande',
  },
  collectHeading: 'Acheter une œuvre à Dubaï',
  collectText:
    'Achetez directement auprès de l’artiste, sans intermédiaire, ou via la Noor Royal Gallery pour les œuvres qui y sont exposées.',
  steps: [
    { title: 'Choisir une œuvre', text: 'Chaque original est une pièce unique 1/1. Les prix figurent sur chaque page d’œuvre.' },
    { title: 'La voir en vrai', text: 'À la Noor Royal Gallery, Jumeirah 2, ou à l’atelier d’Umm Suqeim 1, sur rendez-vous.' },
    { title: 'L’acquérir', text: 'Cadre en bois et certificat d’authenticité signé inclus. La livraison à Dubaï est organisée avec l’artiste.' },
  ],
  abroadHeading: 'Collectionneurs en France et en Europe',
  abroadText:
    'Les œuvres voyagent. Les originaux sont expédiés à l’international par DHL ; une œuvre a récemment été livrée à un collectionneur à Zurich, en Suisse. Emballage, délai et coût de livraison sont confirmés avec vous avant l’achat.',
  shownHeading: 'Expositions à Dubaï',
  exhibitions: [
    { title: 'Noor Royal Gallery', place: 'Jumeirah 2', date: 'mars – décembre 2026' },
    { title: 'Beyond the Gaze', place: 'Alliance Française Dubaï', date: '30 septembre – 14 octobre 2026' },
    { title: 'DIFC Art Night 2025', place: 'Dubai International Financial Centre', date: 'janvier 2025' },
    { title: 'World Art Dubai 2024', place: 'Dubai World Trade Centre', date: 'mai 2024' },
  ],
  allExhibitions: 'Toutes les expositions →',
  aboutHeading: 'L’artiste',
  aboutText:
    'Fabian PhiL est un artiste français installé à Dubaï. Depuis sa première œuvre en couches superposées, en 2011, il crée un pop art qui bouge : portraits de stars de cinéma, pilotes, musiciens et icônes, dont Cheikh Zayed bin Sultan Al Nahyan, où deux couches peintes se réalignent quand on se déplace.',
  enquire: 'Me contacter sur WhatsApp →',
  enquireHref: frWhatsapp.price,
  aboutLink: 'À propos de Fabian PhiL →',
}
