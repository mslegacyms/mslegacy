import "server-only";
import type { Developer, DeveloperProject, ProjectUnitType } from "../types/developerMarketplace";
import type { ProjectDossier } from "../types/decisionDesk";

/**
 * DRAFT listings prepared from the owner's Godrej, Prestige and TVS Emerald folders
 * (reviewed 2 Dec 2026). This module is server-only so that draft facts and media
 * paths never reach the public JavaScript bundle. Records stay `draft` until the
 * owner approves facts and images through the existing CRM publishing workflow.
 *
 * Rule followed throughout: nothing here is invented. A value is either printed in a
 * supplied document (source recorded), taken from an unsigned sales note (marked as
 * such), or left out and shown as "Information pending confirmation".
 */

const REVIEWED_ON = "2026-12-02";
const MEDIA = "/project-media/projects";

/** Prestige Group and Godrej Properties already exist in the catalogue and are reused, not duplicated. */
export const draftDevelopers: Developer[] = [
  {
    id: "dev-tvs-emerald",
    name: "TVS Emerald",
    slug: "tvs-emerald",
    developerType: "Residential developer",
    logoPermissionStatus: "pending_permission",
    description: "Real estate arm of the TVS group. Profile details are pending confirmation from the developer.",
    verificationStatus: "pending_verification",
    status: "inactive",
  },
];

const DRAFT_DISCLAIMER =
  "Draft listing. Figures are taken from developer marketing material and have not been independently verified. Confirm price, availability, possession and approvals with the developer and on the Karnataka RERA portal.";

export const draftProjects: DeveloperProject[] = [
  {
    id: "proj-prestige-avon",
    developerId: "dev-prestige",
    name: "Prestige Avon",
    slug: "prestige-avon",
    projectType: "apartment",
    projectStatus: "upcoming",
    launchStatus: "New launch (developer flyer, Nov 2026)",
    city: "Bangalore",
    microMarket: "North Bengaluru",
    locality: "Thanisandra Main Road",
    address: "Sy No. 96 & 97, Thanisandra Main Road, Yelahanka Hobli, Bengaluru North Taluk, Bengaluru 560064",
    reraNumber: "PRM/KA/RERA/1251/309/PR/131126/009097",
    reraStatus: "pending_verification",
    landArea: "3.16 acres",
    totalUnits: 260,
    towersOrPhases: "3 towers · 3 basements + ground + 18 / 22 / 25 floors",
    configurationSummary: "2 Bed, 3 Bed and 3 Bed + home office",
    priceRange: "₹1.70 Cr – ₹2.80 Cr starting prices by unit type",
    startingPrice: 17000000,
    maxPrice: 28000000,
    currency: "INR",
    amenities: [
      "Clubhouse", "Multipurpose hall", "Pickleball court", "Multipurpose court", "Jogging track",
      "Outdoor gym", "Kids' play area", "Toddlers' play area", "Climbing wall", "Pet park", "Water features",
    ],
    mslegacyVerificationStatus: "pending_verification",
    publicVisibility: "draft",
    enquiryEnabled: true,
    disclaimer: DRAFT_DISCLAIMER,
    heroImage: `${MEDIA}/prestige-group/prestige-avon/hero.webp`,
    cardImage: `${MEDIA}/prestige-group/prestige-avon/card.webp`,
    mediaPermissionStatus: "pending_permission",
    logoPermissionStatus: "pending_permission",
    brochurePermissionStatus: "pending_permission",
    floorPlanPermissionStatus: "pending_permission",
    infoPermissionStatus: "pending_permission",
    lastUpdated: REVIEWED_ON,
  },
  {
    id: "proj-godrej-woods",
    developerId: "dev-godrej",
    name: "Godrej Woods",
    slug: "godrej-woods",
    projectType: "apartment",
    projectStatus: "under_verification",
    city: "Bangalore",
    microMarket: "North Bengaluru",
    locality: "Thanisandra (Kogilu Village)",
    address: "Khatha No. 323/106/9&10, Sy No. 106/9 & 106/10, Kogilu Village, Yelahanka Hobli, Bengaluru 560064",
    reraNumber: "PRM/KA/RERA/1251/472/PR/121125/008248",
    reraStatus: "pending_verification",
    towersOrPhases: "10 towers (A–H, J, K) on the master layout plan",
    configurationSummary: "2 BHK and 3 BHK",
    priceRange: "From ₹1.70 Cr* (developer flyer)",
    startingPrice: 17000000,
    currency: "INR",
    amenities: [
      "Clubhouse", "Lap pool", "Kids' play pond", "Gymnasium", "Badminton", "Squash", "Indoor games",
      "Crèche", "Outdoor co-working", "Kitchen garden", "Barbeque pavilion", "Kids' jungle gym",
    ],
    mslegacyVerificationStatus: "pending_verification",
    publicVisibility: "draft",
    enquiryEnabled: true,
    disclaimer: DRAFT_DISCLAIMER,
    heroImage: `${MEDIA}/godrej-properties/godrej-woods/hero.webp`,
    cardImage: `${MEDIA}/godrej-properties/godrej-woods/card.webp`,
    mediaPermissionStatus: "pending_permission",
    logoPermissionStatus: "pending_permission",
    brochurePermissionStatus: "pending_permission",
    floorPlanPermissionStatus: "pending_permission",
    infoPermissionStatus: "pending_permission",
    lastUpdated: REVIEWED_ON,
  },
  {
    id: "proj-tvs-emerald-altura",
    developerId: "dev-tvs-emerald",
    name: "TVS Emerald Altura",
    slug: "tvs-emerald-altura",
    projectType: "apartment",
    projectStatus: "under_verification",
    city: "Bangalore",
    microMarket: "North Bengaluru",
    locality: "Sathanur, Bagalur Main Road",
    address: "Sathanur, Bengaluru Urban, Karnataka 560064",
    reraNumber: "PRM/KA/RERA/1251/309/PR/040426/008572",
    reraStatus: "pending_verification",
    landArea: "10.06 acres",
    totalUnits: 975,
    towersOrPhases: "12 towers · 2 basements + ground + 12 floors",
    configurationSummary: "2 BHK and 3 BHK (a 1 BHK also appears in the layout booklet)",
    priceRange: "3 BHK from ₹2.40 Cr* (developer flyer); other prices pending",
    startingPrice: 24000000,
    currency: "INR",
    amenities: [
      "2 clubhouses", "2 swimming pools", "2 gymnasiums", "Sky cinema", "Co-working space", "Badminton courts",
      "Pickleball court", "Skating rink", "Jogging track", "Temple", "Man-made waterbody", "Golf simulator",
    ],
    mslegacyVerificationStatus: "pending_verification",
    publicVisibility: "draft",
    enquiryEnabled: true,
    disclaimer: DRAFT_DISCLAIMER,
    heroImage: `${MEDIA}/tvs-emerald/tvs-emerald-altura/hero.webp`,
    cardImage: `${MEDIA}/tvs-emerald/tvs-emerald-altura/card.webp`,
    mediaPermissionStatus: "pending_permission",
    logoPermissionStatus: "pending_permission",
    brochurePermissionStatus: "pending_permission",
    floorPlanPermissionStatus: "pending_permission",
    infoPermissionStatus: "pending_permission",
    lastUpdated: REVIEWED_ON,
  },
];

const unit = (
  id: string, projectId: string, unitLabel: string, bedrooms: number, bathrooms: number,
  builtUpArea: string, carpetArea?: string, priceLabel?: string, startingPrice?: number,
): ProjectUnitType => ({
  id, projectId, unitLabel, unitType: "apartment", bedrooms, bathrooms, builtUpArea, carpetArea,
  priceLabel, startingPrice, floorPlanPermissionStatus: "pending_permission", availabilityStatus: "check_with_developer",
});

export const draftUnitTypes: ProjectUnitType[] = [
  unit("unit-avon-2bed-optima", "proj-prestige-avon", "2 Bed Optima", 2, 2, "1,306 sq ft", "683 sq ft", "₹1.70 Cr*", 17000000),
  unit("unit-avon-3bed-premia-b", "proj-prestige-avon", "3 Bed Premia (B1)", 3, 3, "1,782 sq ft", "982 sq ft", "₹2.25 Cr*", 22500000),
  unit("unit-avon-3bed-premia-c", "proj-prestige-avon", "3 Bed Premia (C1)", 3, 3, "1,920 sq ft", "1,035 sq ft", "₹2.40 Cr*", 24000000),
  unit("unit-avon-3bed-ultima", "proj-prestige-avon", "3 Bed + Home Office Ultima", 3, 3, "2,157 sq ft", "1,168 sq ft", "₹2.80 Cr*", 28000000),

  unit("unit-woods-2bhk-1193", "proj-godrej-woods", "2 BHK + 2T", 2, 2, "1,193.38 sq ft", "719.17 sq ft"),
  unit("unit-woods-2bhk-1224", "proj-godrej-woods", "2 BHK + 2T (larger)", 2, 2, "1,223.76 sq ft", "724.56 sq ft"),
  unit("unit-woods-3bhk-1888", "proj-godrej-woods", "3 BHK + 3T (compact)", 3, 3, "1,887.88 sq ft", "1,026.26 sq ft"),
  unit("unit-woods-3bhk-2191", "proj-godrej-woods", "3 BHK + 3T (mid)", 3, 3, "2,191.36 sq ft", "1,173.66 sq ft"),
  unit("unit-woods-3bhk-2239", "proj-godrej-woods", "3 BHK + 3T (large)", 3, 3, "2,238.57 sq ft", "1,205.43 sq ft"),

  unit("unit-altura-2bhk-classic", "proj-tvs-emerald-altura", "2 BHK Classic", 2, 2, "1,174 sq ft", "732 sq ft"),
  unit("unit-altura-3bhk-classic", "proj-tvs-emerald-altura", "3 BHK Classic", 3, 2, "1,588 sq ft", "968 sq ft"),
  unit("unit-altura-3bhk-premium", "proj-tvs-emerald-altura", "3 BHK Premium", 3, 3, "1,901 sq ft", "1,193 sq ft"),
  unit("unit-altura-3bhk-luxe", "proj-tvs-emerald-altura", "3 BHK Luxe + Staff", 3, 3, "2,133 sq ft", "1,336 sq ft"),
];

const ARTIST = "Artist's impression supplied by the developer — not an actual site photograph";

export const draftDossiers: Record<string, ProjectDossier> = {
  "prestige-avon": {
    slug: "prestige-avon",
    reviewedOn: REVIEWED_ON,
    summary:
      "A three-tower apartment launch on Thanisandra Main Road. The developer's fact sheet and brochure give a consistent picture of size, unit mix and starting prices; nothing has yet been checked against the RERA portal.",
    keyFacts: [
      { label: "RERA registration no.", value: "PRM/KA/RERA/1251/309/PR/131126/009097", basis: "developer_document", source: "Prestige Avon Fact Sheet.PDF p.1; brochure p.1", note: "As printed. Not yet checked on the Karnataka RERA portal." },
      { label: "Land extent", value: "3.16 acres", basis: "developer_document", source: "Fact Sheet p.1" },
      { label: "Homes", value: "260", basis: "developer_document", source: "Fact Sheet p.1" },
      { label: "Towers and height", value: "3 towers · 3B + G + 18 / 22 / 25 floors", basis: "developer_document", source: "Fact Sheet p.1; brochure pp.18–26" },
      { label: "Homes per floor", value: "4", basis: "developer_document", source: "Brochure p.5" },
      { label: "Site address", value: "Sy No. 96 & 97, Thanisandra Main Road, Yelahanka Hobli, Bengaluru 560064", basis: "developer_document", source: "Brochure p.48" },
      { label: "Possession", value: "31 Dec 2030 is the 'intimation of possession' date in the payment schedule", basis: "developer_document", source: "Fact Sheet p.2", note: "This is a payment-schedule date. The RERA completion date has not been checked." },
      { label: "Launch stage", value: "New launch", basis: "developer_document", source: "WhatsApp flyer 29 Nov 2026" },
      { label: "Availability", basis: "pending" },
      { label: "Plan sanction and approving authority", basis: "pending" },
      { label: "Occupancy certificate", basis: "pending", note: "Not expected at launch stage." },
      { label: "Title documents", basis: "pending" },
    ],
    checks: [
      { label: "Developer documents read in full", state: "done", detail: "48-page brochure, 2-page fact sheet, multifold plan sheet and one flyer (all dated Nov 2026)." },
      { label: "Figures cross-checked between documents", state: "issue", detail: "Two starting-price bases are in circulation: the fact sheet shows ₹1.70 Cr (2 Bed) 'all inclusive, excluding registration'; the flyer shows ₹1.54 Cr 'excluding GST, registration, stamp duty and other charges'. A forwarded message says '250+ homes' and '3 acres' against 260 homes and 3.16 acres on the fact sheet." },
      { label: "RERA number checked on the Karnataka RERA portal", state: "not_done", detail: "The number is printed on every document but has not been looked up by MS LEGACY." },
      { label: "Site visit", state: "not_done", detail: "No site visit recorded." },
      { label: "Title and approval documents reviewed", state: "not_done", detail: "None supplied." },
    ],
    documents: [
      { label: "RERA registration", status: "stated_only", detail: "Number printed on developer material; certificate not on file." },
      { label: "Sanctioned plan / building approval", status: "not_received", detail: "No approval document supplied." },
      { label: "Title / encumbrance documents", status: "not_received", detail: "None supplied." },
      { label: "Brochure and fact sheet", status: "on_file", detail: "Developer marketing set, November 2026." },
      { label: "Floor plans", status: "on_file", detail: "Tower and unit plans inside the brochure." },
      { label: "Permission to display developer media", status: "not_received", detail: "No written permission recorded." },
    ],
    costLines: [
      { label: "Starting price — 2 Bed Optima (1,306 sq ft)", value: "₹1.70 Cr*", basis: "developer_document" },
      { label: "Starting price — 3 Bed Premia (1,782 sq ft)", value: "₹2.25 Cr*", basis: "developer_document" },
      { label: "Starting price — 3 Bed Premia (1,920 sq ft)", value: "₹2.40 Cr*", basis: "developer_document" },
      { label: "Starting price — 3 Bed + HO Ultima (2,157 sq ft)", value: "₹2.80 Cr*", basis: "developer_document" },
      { label: "BESCOM charges", value: "₹75 per sq ft + 5% GST", basis: "developer_document" },
      { label: "BWSSB charges", value: "₹75 per sq ft + 5% GST", basis: "developer_document" },
      { label: "Assessment charges", value: "₹25,000 + 18% GST", basis: "developer_document" },
      { label: "Generator charges", value: "₹85 per sq ft + 5% GST", basis: "developer_document" },
      { label: "Advance maintenance (24 months)", value: "₹144 per sq ft + 18% GST", basis: "developer_document" },
      { label: "Maintenance corpus", value: "₹60 per sq ft", basis: "developer_document" },
      { label: "Stamp duty and registration", value: "Not included in any quoted price", basis: "developer_document" },
    ],
    costNotes: [
      "*The fact sheet calls its starting prices 'all inclusive, excluding registration charges', yet the same sheet lists further charges payable on intimation of possession. Ask the developer in writing which charges sit inside the quoted price.",
      "GST is stated as payable additionally with every instalment.",
      "Floor-rise, car parking and preferred-location charges are not mentioned in the supplied documents.",
    ],
    paymentPlan: {
      title: "Developer payment schedule",
      basis: "developer_document",
      rows: [
        { stage: "On booking", share: "10% + GST" },
        { stage: "On initiation of agreement", share: "10% + GST" },
        { stage: "23 instalments, 10 Feb 2027 to 10 Oct 2030 (every two months)", share: "3.4% + GST each" },
        { stage: "On intimation of possession (31 Dec 2030)", share: "1.8% + GST" },
      ],
      note: "Time-linked rather than construction-linked: instalments fall due on fixed dates.",
    },
    commute: [
      { place: "Namma Metro Phase 2B (Blue Line) station", time: "10 min", category: "transit" },
      { place: "Kempegowda International Airport", time: "30 min", category: "transit" },
      { place: "Manyata Tech Park", time: "10 min", category: "work" },
      { place: "Bhartiya Mall", time: "5 min", category: "retail" },
      { place: "Elements Mall", time: "10 min", category: "retail" },
      { place: "Phoenix Mall of Asia", time: "20 min", category: "retail" },
    ],
    commuteNote: "Times come from a forwarded sales message, not from the brochure. MS LEGACY has not timed these routes; peak-hour travel on Thanisandra Main Road can differ substantially.",
    gallery: [
      { src: `${MEDIA}/prestige-group/prestige-avon/hero.webp`, alt: "Rendering of the three Prestige Avon towers seen from the road", width: 1600, height: 1136, credit: ARTIST },
      { src: `${MEDIA}/prestige-group/prestige-avon/gallery-02.webp`, alt: "Aerial rendering of the Prestige Avon site and towers", width: 1400, height: 976, credit: ARTIST },
      { src: `${MEDIA}/prestige-group/prestige-avon/gallery-03.webp`, alt: "Rendering of a bedroom interior", width: 1400, height: 976, credit: ARTIST },
      { src: `${MEDIA}/prestige-group/prestige-avon/gallery-04.webp`, alt: "Rendering of the sports courts and lawn", width: 1400, height: 878, credit: ARTIST },
    ],
    plans: [
      { title: "Master plan", src: `${MEDIA}/prestige-group/prestige-avon/plan-master.webp`, width: 1800, height: 1317 },
      { title: "Tower 1 — typical floor (2nd to 18th)", src: `${MEDIA}/prestige-group/prestige-avon/plan-tower1.webp`, width: 1800, height: 1317 },
      { title: "2 Bed Optima — unit plan", src: `${MEDIA}/prestige-group/prestige-avon/plan-optima.webp`, width: 1800, height: 1317 },
      { title: "3 Bed + Home Office Ultima — unit plan", src: `${MEDIA}/prestige-group/prestige-avon/plan-ultima.webp`, width: 1800, height: 1317 },
    ],
    openQuestions: [
      "Which starting price should be shown: ₹1.70 Cr (fact sheet, all inclusive excl. registration) or ₹1.54 Cr (flyer, excl. GST and charges)?",
      "Confirm the RERA number on the Karnataka RERA portal and record the registered completion date.",
      "Written permission from Prestige (or its authorised channel desk) to display renders, plans and the brochure.",
    ],
    brochure: { available: false, note: "Brochure is on file. Download is switched off until the developer's sharing permission is recorded." },
    amenitiesBasis: "developer_document",
  },

  "godrej-woods": {
    slug: "godrej-woods",
    reviewedOn: REVIEWED_ON,
    summary:
      "A ten-tower Godrej Properties community marketed as Thanisandra, with its registered site address in Kogilu Village. Plans and unit areas are well documented; land extent, unit count, completion date and most prices rest on an unsigned sales note.",
    keyFacts: [
      { label: "RERA registration no.", value: "PRM/KA/RERA/1251/472/PR/121125/008248", basis: "developer_document", source: "Master layout plan; floor plan booklet; flyer", note: "As printed. An older presentation still carries the acknowledgement number ACK/KA/RERA/1251/472/PR/071125/009755." },
      { label: "Registered site address", value: "Sy No. 106/9 & 106/10, Kogilu Village, Yelahanka Hobli, Bengaluru 560064", basis: "developer_document", source: "Godrej woods 2.pdf (disclaimer page)", note: "Marketed as 'Thanisandra'; the registered address is Kogilu Village." },
      { label: "Towers", value: "10 (A–H, J, K)", basis: "developer_document", source: "Master layout plan" },
      { label: "Clubhouse", value: "1,650+ sq m", basis: "developer_document", source: "Godrej woods 2.pdf" },
      { label: "Central greens", value: "2,040+ sq m", basis: "developer_document", source: "Godrej woods 2.pdf" },
      { label: "Land extent", value: "7 acres", basis: "sales_note", source: "Godrejwoods.jpeg (summary table)" },
      { label: "Homes", value: "558", basis: "sales_note", source: "Godrejwoods.jpeg" },
      { label: "Completion", value: "November 2030", basis: "sales_note", source: "Godrejwoods.jpeg", note: "Not found in any developer document supplied." },
      { label: "Approving authority", value: "BBMP", basis: "sales_note", source: "Godrejwoods.jpeg" },
      { label: "Open space", value: "78%", basis: "sales_note", source: "Godrejwoods.jpeg" },
      { label: "Green-building rating", value: "IGBC Gold", basis: "sales_note", source: "Godrejwoods.jpeg", note: "No certificate on file." },
      { label: "Availability", basis: "pending" },
      { label: "Title documents", basis: "pending" },
    ],
    checks: [
      { label: "Developer documents read in full", state: "done", detail: "36-page presentation, 58-page floor plan booklet, master layout plan, one flyer and three sales-desk images." },
      { label: "Figures cross-checked between documents", state: "issue", detail: "The presentation shows a RERA acknowledgement number while the later plan documents show the registration number. Three different payment plans appear (30:40:30, 25×4 and 20:80 on the flyer, plus two milestone tables) without saying which applies to which inventory." },
      { label: "RERA number checked on the Karnataka RERA portal", state: "not_done", detail: "Not yet looked up by MS LEGACY." },
      { label: "Site visit", state: "not_done", detail: "No site visit recorded." },
      { label: "Title and approval documents reviewed", state: "not_done", detail: "None supplied. BBMP approval and IGBC rating are sales-note claims only." },
    ],
    documents: [
      { label: "RERA registration", status: "stated_only", detail: "Number printed on developer material; certificate not on file." },
      { label: "Sanctioned plan / building approval", status: "stated_only", detail: "'BBMP' appears in a sales note; no approval document supplied." },
      { label: "Title / encumbrance documents", status: "not_received", detail: "None supplied." },
      { label: "Presentation and plan booklet", status: "on_file", detail: "Developer documents dated November 2025." },
      { label: "Floor plans", status: "on_file", detail: "58-page booklet with RERA carpet areas." },
      { label: "Permission to display developer media", status: "not_received", detail: "No written permission recorded." },
    ],
    costLines: [
      { label: "Starting price", value: "₹1.70 Cr*", basis: "developer_document" },
      { label: "2 BHK (1,193 and 1,223 sq ft)", value: "₹1.7 – 1.8 Cr + registration", basis: "sales_note" },
      { label: "3 BHK (1,888 to 2,300 sq ft)", value: "₹2.5 – 3.2 Cr + registration", basis: "sales_note" },
      { label: "Stamp duty, registration, GST and other charges", value: "Over and above the agreement value", basis: "developer_document" },
      { label: "Advance maintenance and sinking fund", value: "Charged on notice of possession; amount not supplied", basis: "sales_note" },
    ],
    costNotes: [
      "*The developer's own disclaimer describes quoted prices as 'an indicative agreement value' with stamp duty, registration, GST and other charges on top.",
      "Per-square-foot rate, floor rise, parking and clubhouse charges are not in the supplied documents.",
    ],
    paymentPlan: {
      title: "Milestone payment table (sales-desk image)",
      basis: "sales_note",
      rows: [
        { stage: "On booking, then within 15 days", share: "5% + 5%" },
        { stage: "Within 60 days of booking", share: "10%" },
        { stage: "Foundation and upper basement", share: "10% + 5%" },
        { stage: "1st and 4th floor slabs", share: "7.5% + 7.5%" },
        { stage: "6th, 9th and 12th floor slabs, terrace", share: "5% each" },
        { stage: "External and internal painting, fire NOC, OC application", share: "5% each" },
        { stage: "On notice of possession", share: "10%" },
      ],
      note: "A second, shorter table (5 / 5 / 10 / 10 / 40 / 20 / 10) and three flyer plans were also supplied. Confirm which plan applies before quoting.",
    },
    commute: [
      { place: "Upcoming metro station", time: "10 min", category: "transit" },
      { place: "Kempegowda International Airport", time: "15 min", category: "transit" },
      { place: "Yelahanka Railway Station", time: "15 min", category: "transit" },
      { place: "Bhartiya Centre of Information Technology", time: "7 min", category: "work" },
      { place: "Manyata Tech Park", time: "12 min", category: "work" },
      { place: "REVA University", time: "2 min", category: "school" },
      { place: "Delhi Public School", time: "7 min", category: "school" },
      { place: "Cytecare Hospital", time: "7 min", category: "health" },
      { place: "Bhartiya Mall of Bengaluru", time: "8 min", category: "retail" },
    ],
    commuteNote: "Times are the developer's, stated as 'distance as per Google Maps'. MS LEGACY has not timed these routes. The 15-minute airport figure in particular should be tested at the hours you would travel.",
    gallery: [
      { src: `${MEDIA}/godrej-properties/godrej-woods/hero.webp`, alt: "Rendering of the Godrej Woods entrance with towers on both sides", width: 1600, height: 1095, credit: ARTIST },
      { src: `${MEDIA}/godrej-properties/godrej-woods/gallery-02.webp`, alt: "Rendering of the central water court between towers", width: 1400, height: 958, credit: ARTIST },
      { src: `${MEDIA}/godrej-properties/godrej-woods/gallery-03.webp`, alt: "Rendering of the view from a balcony across the central greens", width: 1400, height: 958, credit: ARTIST },
    ],
    plans: [
      { title: "Master layout plan with unit series", src: `${MEDIA}/godrej-properties/godrej-woods/plan-master.webp`, width: 2000, height: 1415 },
      { title: "2 BHK + 2T — unit plan", src: `${MEDIA}/godrej-properties/godrej-woods/plan-2bhk.webp`, width: 1800, height: 1273 },
      { title: "3 BHK + 3T — unit plan", src: `${MEDIA}/godrej-properties/godrej-woods/plan-3bhk.webp`, width: 1800, height: 1273 },
    ],
    openQuestions: [
      "Who prepared the summary table (7 acres, 558 units, Nov 2030, BBMP, 78% open space, IGBC Gold)? Those facts need a developer document before they are shown as confirmed.",
      "Should the listing location read Thanisandra (marketing name) or Kogilu Village (registered address)? The draft shows both.",
      "Written permission from Godrej Properties to display renders, plans and the presentation. Their disclaimer asks buyers not to rely on information on any other website.",
    ],
    brochure: { available: false, note: "Presentation is on file. Download is switched off until the developer's sharing permission is recorded." },
    amenitiesBasis: "developer_document",
  },

  "tvs-emerald-altura": {
    slug: "tvs-emerald-altura",
    reviewedOn: REVIEWED_ON,
    summary:
      "A 12-tower TVS Emerald community at Sathanur on Bagalur Main Road. Scale, layout and unit plans are documented by the developer; prices are thin (one 3 BHK starting figure) and no possession date was supplied.",
    keyFacts: [
      { label: "RERA registration no.", value: "PRM/KA/RERA/1251/309/PR/040426/008572", basis: "developer_document", source: "Sathanur VP Deck; layout booklet; flyer", note: "As printed. Not yet checked on the Karnataka RERA portal." },
      { label: "Project name", value: "Altura (flyer) / TVS Emerald Sathanur (presentation)", basis: "developer_document", source: "WhatsApp flyer 30 Nov 2026; VP Deck p.1", note: "Confirm the name registered with RERA." },
      { label: "Land extent", value: "10.06 acres", basis: "developer_document", source: "VP Deck p.17" },
      { label: "Homes", value: "975", basis: "developer_document", source: "VP Deck p.17" },
      { label: "Towers and height", value: "12 towers · 2B + G + 12 floors", basis: "developer_document", source: "VP Deck p.17" },
      { label: "Clubhouse", value: "Two clubhouses, 29,000+ sq ft", basis: "developer_document", source: "VP Deck pp.17, 30" },
      { label: "Green-building rating", value: "EDGE L2 pre-certified", basis: "developer_document", source: "VP Deck p.17", note: "No certificate on file." },
      { label: "Site address", value: "Sathanur, Bengaluru Urban 560064 (on Bagalur Main Road)", basis: "developer_document", source: "Layout booklet; VP Deck p.17" },
      { label: "Possession", basis: "pending" },
      { label: "Availability", basis: "pending" },
      { label: "Plan sanction and approving authority", basis: "pending" },
      { label: "Title documents", basis: "pending" },
    ],
    checks: [
      { label: "Developer documents read in full", state: "done", detail: "60-page presentation, 100-page and 16-page tower layout booklets, ground floor plans, one flyer, one payment table and an introduction note." },
      { label: "Figures cross-checked between documents", state: "issue", detail: "The presentation and introduction note describe 2 and 3 BHK homes only; the July 2026 layout booklet also shows a 1 BHK (818 sq ft) in Tower 1. Size ranges differ slightly between the note and the presentation." },
      { label: "RERA number checked on the Karnataka RERA portal", state: "not_done", detail: "Not yet looked up by MS LEGACY." },
      { label: "Site visit", state: "not_done", detail: "No site visit recorded." },
      { label: "Title and approval documents reviewed", state: "not_done", detail: "None supplied." },
    ],
    documents: [
      { label: "RERA registration", status: "stated_only", detail: "Number printed on developer material; certificate not on file." },
      { label: "Sanctioned plan / building approval", status: "not_received", detail: "No approval document supplied." },
      { label: "Title / encumbrance documents", status: "not_received", detail: "None supplied." },
      { label: "Presentation and layout booklets", status: "on_file", detail: "Developer documents dated April to July 2026." },
      { label: "Floor plans", status: "on_file", detail: "Tower-wise booklets with saleable and RERA carpet areas." },
      { label: "Permission to display developer media", status: "not_received", detail: "No written permission recorded." },
    ],
    costLines: [
      { label: "3 BHK starting price", value: "₹2.40 Cr* onwards", basis: "developer_document" },
      { label: "2 BHK price", value: "Information pending confirmation", basis: "pending" },
      { label: "Other charges, GST, stamp duty and registration", value: "Information pending confirmation", basis: "pending" },
    ],
    costNotes: [
      "*From a developer flyer; the conditions behind the asterisk are too small to read on the copy supplied.",
      "Always pay booking amounts only to the project's RERA-designated account, confirmed directly with the developer. MS LEGACY does not collect booking money.",
    ],
    paymentPlan: {
      title: "Construction-linked payment table (sales-desk image)",
      basis: "sales_note",
      rows: [
        { stage: "On booking, then within 15 days", share: "10% + 10%" },
        { stage: "Excavation and foundation of your tower", share: "5% + 5%" },
        { stage: "Ground, 2nd, 4th, 6th and 8th floor slabs", share: "7.5% each" },
        { stage: "10th and 12th floor slabs", share: "10% each" },
        { stage: "Flooring of your unit", share: "7.5%" },
        { stage: "On intimation of possession", share: "5%" },
      ],
      note: "The flyer also advertises a '25×4' plan for limited units. Confirm which plan applies.",
    },
    commute: [
      { place: "Bagalur Cross metro station (upcoming)", time: "7 min", category: "transit" },
      { place: "Yelahanka Railway Station", time: "13 min", category: "transit" },
      { place: "Kempegowda International Airport", time: "30 min", category: "transit" },
      { place: "Bhartiya City IT Park", time: "8 min", category: "work" },
      { place: "Manyata Tech Park", time: "20 min", category: "work" },
      { place: "REVA University", time: "3 min", category: "school" },
      { place: "Delhi Public School", time: "6 min", category: "school" },
      { place: "Manipal Hospital", time: "8 min", category: "health" },
      { place: "Bhartiya City Mall", time: "8 min", category: "retail" },
    ],
    commuteNote: "Times are the developer's. Its own documents disagree on the airport (30 minutes in the presentation, 20 minutes in the introduction note). The metro stations listed are upcoming, not operational. MS LEGACY has not timed these routes.",
    gallery: [
      { src: `${MEDIA}/tvs-emerald/tvs-emerald-altura/hero.webp`, alt: "Rendering of the Altura towers at dusk, cropped from a developer flyer", width: 720, height: 400, credit: ARTIST },
    ],
    plans: [
      { title: "Master layout plan and clubhouse schedule", src: `${MEDIA}/tvs-emerald/tvs-emerald-altura/plan-master.webp`, width: 1800, height: 1273 },
      { title: "2 BHK Classic — unit plan", src: `${MEDIA}/tvs-emerald/tvs-emerald-altura/plan-2bhk.webp`, width: 1800, height: 1273 },
      { title: "3 BHK Premium — unit plan", src: `${MEDIA}/tvs-emerald/tvs-emerald-altura/plan-3bhk.webp`, width: 1800, height: 1273 },
    ],
    openQuestions: [
      "Confirm the RERA-registered project name (Altura?) and the possession date.",
      "Price sheet for 2 BHK and the other 3 BHK types, with the charges that sit outside the quoted price.",
      "A proper project render: the only one supplied is a low-resolution crop from a flyer.",
      "Written permission from TVS Emerald to display renders and plans.",
    ],
    brochure: { available: false, note: "The presentation on file contains expression-of-interest terms and the developer's bank details, so it will not be offered as a download. A clean brochure is needed." },
    amenitiesBasis: "developer_document",
  },
};
