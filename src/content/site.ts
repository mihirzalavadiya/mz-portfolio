// Single source of truth for links you update often.
// Sirf yahan value badlo — poori site apne aap update ho jaayegi.
export const SITE_CONFIG = {
  // 👇 Apna resume link yahan update karo (Google Drive / Notion / hosted PDF — koi bhi).
  //    Jab bhi resume change ho, bas ye ek line badalni hai.
  resumeUrl:
    'https://drive.google.com/file/d/1d6p2-vDFuTVDOHcUVeKXePtlNr1fYlC0/view?usp=sharing',

  // Social links (footer ke liye — jab chaaho fill kar dena).
  socials: {
    github: 'https://github.com/mihirzalavadiya',
    linkedin: 'https://www.linkedin.com/in/mihirzalavadiya',
    twitter: '',
  },

  // Contact form endpoint. Formspree pe free form banao (https://formspree.io),
  // apna endpoint (e.g. 'https://formspree.io/f/xxxxxx') yahan paste karo →
  // form seedhe email pe aayega. Khaali chhoda to form purane mailto par chalega.
  contactFormEndpoint: '',
};
