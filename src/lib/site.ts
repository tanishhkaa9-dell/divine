export const SITE = {
  name: 'Divine Agro Foods',
  phoneDisplay: '+91 81686 00826',
  phoneHref: 'tel:+918168600826',
  whatsapp: '918168600826',
  email: 'info@divineagrofoods.com',
  addressLines: ['Ratan Nagar Complex, Dukheri Road', 'Village Mohra, District Ambala', 'Haryana 133004'],
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Ratan+Nagar+Complex+Dukheri+Road+Mohra+Ambala',
  feedbackDisplay: '+91 98961 08953',
  feedbackHref: 'tel:+919896108953',
  regions: ['Haryana', 'Punjab', 'Delhi NCR', 'Uttar Pradesh', 'Rajasthan', 'Himachal Pradesh', 'Jammu & Kashmir', 'Uttarakhand'],
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject: string, body: string) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
