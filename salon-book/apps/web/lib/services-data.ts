export type ServiceCategory =
  | "Haircuts & Styling"
  | "Color & Treatments"
  | "Skincare & Facials"
  | "Grooming & Spa"

export type SalonService = {
  id: string
  image: string
  category: ServiceCategory
  title: string
  description: string
  details: string
  salon: string
  stylist: string
  rating: number
  duration: number
  price: number
  preparation: string
}

export const serviceCategories: ServiceCategory[] = [
  "Haircuts & Styling",
  "Color & Treatments",
  "Skincare & Facials",
  "Grooming & Spa",
]

export const salonServices: SalonService[] = [
  {
    id: "signature-cut-finish",
    image: "https://i.ibb.co.com/LXbWLCFS/Gemini-Generated-Image-eb2e457df00e0b39.jpg",
    category: "Haircuts & Styling",
    title: "Signature Cut & Finish",
    description: "A considered cut finished with a soft, polished blow-dry.",
    details:
      "A personalized consultation, relaxing wash, and precision cut come together in a finish shaped around your texture, routine, and preferred style.",
    salon: "The Still Room",
    stylist: "Maya Chen",
    rating: 4.9,
    duration: 60,
    price: 68,
    preparation: "Bring a reference photo if you have a particular shape or finish in mind.",
  },
  {
    id: "wash-cut-blowout",
    image: "https://i.ibb.co.com/XfL1jQMh/Gemini-Generated-Image-eb2e457df00e0b39-1.jpg",
    category: "Haircuts & Styling",
    title: "Wash, Cut & Blowout",
    description: "A fresh shape, relaxing wash, and style to suit your day.",
    details:
      "Settle in for a gentle cleanse, a shape-up tailored to your preferences, and a professional blowout with time to refine the final look.",
    salon: "Juniper & Co.",
    stylist: "Elena Brooks",
    rating: 4.8,
    duration: 75,
    price: 78,
    preparation: "Arrive with your usual style; your stylist will discuss the finish during consultation.",
  },
  {
    id: "soft-layers-style",
    image: "https://i.ibb.co.com/JRNHcFsT/Gemini-Generated-Image-eb2e457df00e0b39-5.jpg",
    category: "Haircuts & Styling",
    title: "Soft Layers & Style",
    description: "Light, movement-friendly layers with a natural finish.",
    details:
      "Softly blended layers add movement while keeping your overall shape easy to wear. Your stylist will adapt the cut to your length and texture.",
    salon: "Common Thread Studio",
    stylist: "Noah Reyes",
    rating: 4.9,
    duration: 55,
    price: 62,
    preparation: "Think about how you usually wear your hair so the shape can suit your daily routine.",
  },
  {
    id: "gloss-tone-refresh",
    image: "https://i.ibb.co.com/sZZXYJz/Gemini-Generated-Image-7c4e6e88b8dbd25f.jpg",
    category: "Color & Treatments",
    title: "Gloss & Tone Refresh",
    description: "Bring shine and balance back to your existing color.",
    details:
      "A custom gloss refreshes tone and adds luminous shine. Your stylist will review your current color and desired result before beginning.",
    salon: "Morrow Salon",
    stylist: "Talia James",
    rating: 5.0,
    duration: 90,
    price: 105,
    preparation: "Share any recent color services or sensitivities with your stylist before the appointment.",
  },
  {
    id: "dimensional-balayage",
    image: "https://i.ibb.co.com/Kc4t7S3G/Gemini-Generated-Image-7c4e6e88b8dbd25f-1.jpg",
    category: "Color & Treatments",
    title: "Dimensional Balayage",
    description: "Hand-painted dimension tailored to your natural tone.",
    details:
      "A custom color consultation and hand-painted placement create soft dimension that complements your base tone and desired level of contrast.",
    salon: "Violet House",
    stylist: "Amara Patel",
    rating: 4.9,
    duration: 180,
    price: 225,
    preparation: "Bring inspiration photos and mention any previous color treatments during consultation.",
  },
  {
    id: "calm-clear-facial",
    image: "https://i.ibb.co.com/gnGCDBT/Gemini-Generated-Image-d736ca3643d6bdfb.jpg",
    category: "Skincare & Facials",
    title: "Calm & Clear Facial",
    description: "A gentle, restorative facial focused on skin balance.",
    details:
      "A skin consultation guides a gentle cleanse, targeted treatment, and soothing hydration selected to support your skin’s current needs.",
    salon: "Sunday Skin Studio",
    stylist: "Nina Flores",
    rating: 4.8,
    duration: 60,
    price: 112,
    preparation: "Arrive with clean skin if convenient and share any sensitivities or current skin concerns.",
  },
  {
    id: "hydration-facial",
    image: "https://i.ibb.co.com/5WzF0LRx/Gemini-Generated-Image-eb2e457df00e0b39-2.jpg",
    category: "Skincare & Facials",
    title: "Deep Hydration Facial",
    description: "Comforting hydration and a fresh, dewy finish.",
    details:
      "A relaxing facial with gentle exfoliation and layered hydration leaves skin feeling comfortable and refreshed. Products are chosen with your skin in mind.",
    salon: "Softlight Esthetics",
    stylist: "Iris Kim",
    rating: 4.9,
    duration: 50,
    price: 98,
    preparation: "Avoid introducing new active skincare immediately before your visit; mention any sensitivities to your esthetician.",
  },
  {
    id: "restorative-massage",
    image: "https://i.ibb.co.com/N6jCDp3T/Gemini-Generated-Image-c062366a58168c20.jpg",
    category: "Grooming & Spa",
    title: "Restorative Massage",
    description: "Unwind with a personalized full-body relaxation session.",
    details:
      "This restorative session is adjusted to your comfort and preferences, with time to discuss pressure, focus areas, and any accommodations.",
    salon: "Kindred Grooming & Spa",
    stylist: "Theo Martin",
    rating: 4.9,
    duration: 75,
    price: 132,
    preparation: "Wear comfortable clothing and let your therapist know about any areas you would like them to avoid.",
  },
  {
    id: "scalp-reset",
    image: "https://i.ibb.co.com/JFQqwF1Y/Gemini-Generated-Image-c062366a58168c20-1.jpg",
    category: "Grooming & Spa",
    title: "Scalp Reset Treatment",
    description: "A soothing cleanse and scalp massage to restore balance.",
    details:
      "A thorough scalp cleanse is paired with a calming massage and nourishing finish, leaving your scalp feeling refreshed and your hair light.",
    salon: "The Quiet Room",
    stylist: "Lena Brooks",
    rating: 4.7,
    duration: 45,
    price: 84,
    preparation: "Share any scalp sensitivities or product allergies with your stylist before the treatment.",
  },
]

export const salonServicesById: Readonly<Record<string, SalonService>> =
  Object.fromEntries(salonServices.map((service) => [service.id, service]))
