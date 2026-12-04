/* ==========================================================================
   Content schema
   ==========================================================================

   What each collection stores, and how the panel should ask for it. The list
   view and the editor are both generated from this, so adding a field is one
   entry here rather than an edit in three files.

   Field types
     text        one line
     textarea    several lines
     number      numeric input, stored as a number
     checkbox    boolean
     date        ISO yyyy-mm-dd, which is what the renderer formats
     select      fixed `options`, or `optionsFrom` another collection
     image       data URI or a path under assets/img/
     list        array of strings, one input per entry
     objectList  array of objects, `fields` describes one
     group       a nested object, `fields` describes it
     blocks      a journal article: heading / text / quote / image

   Derived fields - prices as text, durations, slugs, map URLs - are absent
   on purpose. They are worked out by JTS.derive() when the site renders, and
   store.js strips them before a write.
   ========================================================================== */

const FACTS = {
  name: "facts", label: "Facts panel", type: "objectList",
  help: "The boxes under the photo. Six reads well; nine is the most that fits.",
  itemLabel: "Fact",
  fields: [
    { name: "label", label: "Label", type: "text", placeholder: "Best Season" },
    { name: "value", label: "Value", type: "text", placeholder: "Jul, Aug, Sep & Oct" }
  ]
};

const OVERVIEW = {
  name: "overview", label: "Overview", type: "group",
  fields: [
    {
      name: "paragraphs", label: "Paragraphs", type: "list", multiline: true,
      help: "Each entry is one paragraph in the Overview tab."
    },
    {
      name: "highlights", label: "Highlights", type: "list",
      help: "The bulleted list under the paragraphs."
    }
  ]
};

const DETAIL_FAQS = {
  name: "faqs", label: "Questions", type: "objectList",
  itemLabel: "Question",
  fields: [
    { name: "question", label: "Question", type: "text" },
    { name: "answer", label: "Answer", type: "textarea" }
  ]
};

const ORDER = {
  name: "order", label: "Sort order", type: "number",
  help: "Lower numbers come first. Leave blank to sort by name."
};

const MAP = [
  {
    name: "mapQuery", label: "Map pin", type: "text",
    placeholder: "Watamu Marine National Park, Kenya",
    help: "A place name. The embedded map drops its pin here, so keep it specific."
  },
  {
    name: "mapZoom", label: "Map zoom", type: "number",
    help: "9 for a whole park, 12 for a town, 15 for a building."
  }
];

export const SCHEMA = {

  destinations: {
    label: "Destinations", singular: "destination", idFrom: "name",
    blurb: "The places we sell. Each one gets its own page.",
    columns: ["image", "name", "region", "featured"],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, placeholder: "Watamu" },
      { name: "region", label: "County", type: "text", placeholder: "Kilifi" },
      { name: "strapline", label: "Strapline", type: "text", placeholder: "Marine park" },
      {
        name: "featured", label: "Show on the home page", type: "checkbox",
        help: "The home page shows the first four that are ticked."
      },
      { name: "image", label: "Photo", type: "image" },
      {
        name: "alt", label: "Photo description", type: "text",
        help: "Read aloud by screen readers, and shown if the photo fails to load."
      },
      ...MAP,
      ORDER,
      {
        name: "detail", label: "Destination page", type: "group",
        help: "Leave the whole section empty and the page shows an enquiry panel instead.",
        fields: [
          { name: "heroTitle", label: "Banner title", type: "text" },
          FACTS, OVERVIEW, DETAIL_FAQS
        ]
      }
    ]
  },

  packages: {
    label: "Packages", singular: "package", idFrom: "title",
    blurb: "The trips we sell, with prices in Kenyan Shillings.",
    columns: ["image", "title", "location", "price", "featured"],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, placeholder: "3 Days Diani Beach Escape by Road" },
      {
        name: "destinationId", label: "Destination", type: "select",
        optionsFrom: "destinations", allowEmpty: "Not a Kenyan destination",
        help: "Links the trip to a destination page. Leave empty for trips abroad."
      },
      { name: "location", label: "Location shown on the card", type: "text", placeholder: "Diani, Kwale" },
      { name: "days", label: "Days", type: "number", required: true, help: "Nights are worked out from this." },
      { name: "price", label: "Price per adult (KSh)", type: "number", required: true },
      { name: "was", label: "Was (KSh)", type: "number", help: "Leave blank for no discount badge." },
      { name: "priceChild", label: "Price per child (KSh)", type: "number" },
      { name: "wasChild", label: "Child was (KSh)", type: "number" },
      { name: "featured", label: "Show in the home page slider", type: "checkbox" },
      { name: "image", label: "Photo", type: "image" },
      { name: "alt", label: "Photo description", type: "text" },
      ...MAP,
      ORDER,
      {
        name: "detail", label: "Package page", type: "group",
        help: "Leave empty and the page offers an enquiry panel instead of an itinerary.",
        fields: [
          { name: "heroTitle", label: "Banner title", type: "text" },
          FACTS, OVERVIEW,
          {
            name: "itinerary", label: "Itinerary", type: "objectList",
            itemLabel: "Day",
            fields: [
              { name: "day", label: "Day", type: "text", placeholder: "Day 01" },
              { name: "title", label: "Title", type: "text" },
              { name: "body", label: "What happens", type: "textarea" }
            ]
          },
          { name: "includes", label: "The cost includes", type: "list" },
          { name: "excludes", label: "The cost excludes", type: "list" },
          DETAIL_FAQS
        ]
      }
    ]
  },

  posts: {
    label: "Journal", singular: "post", idFrom: "title",
    blurb: "Articles on the journal page.",
    columns: ["image", "title", "date", "author"],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "author", label: "Author", type: "text", placeholder: "Jambo Trail" },
      { name: "date", label: "Published", type: "date", required: true },
      { name: "image", label: "Header photo", type: "image" },
      { name: "alt", label: "Photo description", type: "text" },
      {
        name: "excerpt", label: "Summary", type: "textarea", required: true,
        help: "Shown on the journal listing, and used as the article if the body is empty."
      },
      ORDER,
      {
        name: "body", label: "Article", type: "blocks",
        help: "Blocks render in order. Two image blocks in a row sit side by side."
      }
    ]
  },

  services: {
    label: "Services", singular: "service", idFrom: "title",
    blurb: "The core business list on the about page.",
    columns: ["title", "summary"],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "summary", label: "Summary", type: "textarea", required: true },
      {
        name: "icon", label: "Icon", type: "text", placeholder: "fa-solid fa-passport",
        help: "A Font Awesome class. The site already loads Font Awesome; do not add another icon set."
      },
      {
        name: "link", label: "Links to", type: "select",
        options: ["contact.html", "tours.html", "activities.html", "destinations.html", "about.html"]
      },
      ORDER
    ]
  },

  activities: {
    label: "Activities", singular: "activity", idFrom: "title",
    blurb: "The cards on the activities page.",
    columns: ["image", "title", "strapline"],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "strapline", label: "Strapline", type: "text", placeholder: "Over the Mara" },
      { name: "image", label: "Photo", type: "image" },
      { name: "alt", label: "Photo description", type: "text" },
      ORDER
    ]
  },

  faqs: {
    label: "FAQs", singular: "question", idFrom: "question",
    blurb: "The two columns on the FAQ page, split evenly.",
    columns: ["question"],
    fields: [
      { name: "question", label: "Question", type: "text", required: true },
      { name: "answer", label: "Answer", type: "textarea", required: true },
      ORDER
    ]
  },

  team: {
    label: "Team", singular: "team member", idFrom: "name",
    blurb: "Shown under Our Team on the about page.",
    columns: ["image", "name", "role"],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "role", label: "Role", type: "text", required: true },
      { name: "bio", label: "Short bio", type: "textarea" },
      { name: "image", label: "Photo", type: "image", maxEdge: 900 },
      { name: "alt", label: "Photo description", type: "text" },
      ORDER
    ]
  },

  advantages: {
    label: "Advantages", singular: "advantage", idFrom: "title",
    blurb: "The “What sets us apart” row on the about page.",
    columns: ["title"],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "icon", label: "Icon", type: "text", placeholder: "fa-solid fa-tags" },
      ORDER
    ]
  }
};

/* The company profile is one document rather than a collection. */
export const SITE_SCHEMA = {
  label: "Company profile",
  blurb: "Used across every page: the header, the footer, the contact page and the map.",
  fields: [
    { name: "name", label: "Registered name", type: "text", required: true },
    { name: "shortName", label: "Short name", type: "text" },
    { name: "tagline", label: "Tagline", type: "text" },
    { name: "strapline", label: "Strapline", type: "text" },
    { name: "phone", label: "Phone, as displayed", type: "text", required: true, placeholder: "+254 711 163 396" },
    {
      name: "whatsapp", label: "Phone, for dialling", type: "text", required: true,
      placeholder: "+254711163396",
      help: "No spaces. This is what tel: and WhatsApp links use."
    },
    { name: "email", label: "Email", type: "text", required: true },
    { name: "website", label: "Website", type: "text" },
    {
      name: "address", label: "Office", type: "group",
      help: "The footer line and the contact map are both built from these.",
      fields: [
        { name: "building", label: "Building", type: "text", placeholder: "Applewood" },
        { name: "street", label: "Street", type: "text", placeholder: "Ngong Road" },
        { name: "landmark", label: "Landmark", type: "text", placeholder: "Opposite ..." },
        { name: "city", label: "City", type: "text", placeholder: "Nairobi" },
        { name: "country", label: "Country", type: "text", placeholder: "Kenya" }
      ]
    },
    { name: "intro", label: "Introduction", type: "textarea" },
    { name: "vision", label: "Vision", type: "textarea" },
    { name: "mission", label: "Mission", type: "textarea" },
    {
      name: "social", label: "Social links", type: "objectList", itemLabel: "Link",
      fields: [
        { name: "network", label: "Network", type: "text", placeholder: "facebook" },
        { name: "icon", label: "Icon", type: "text", placeholder: "fa-brands fa-facebook-f" },
        { name: "url", label: "URL", type: "text", placeholder: "https://facebook.com/..." }
      ]
    }
  ]
};

export const BLOCK_TYPES = [
  { value: "text", label: "Paragraph" },
  { value: "heading", label: "Heading" },
  { value: "quote", label: "Pull quote" },
  { value: "image", label: "Image" }
];
