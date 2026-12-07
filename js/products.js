/* Matein Software Systems — site data.
   Every product page, menu, card and download row is built from this file.
   To add a program: copy one object in `products`, change its fields, then copy
   products/dentacare.html to products/<id>.html and set data-product="<id>" in it.
   Add its Arabic and Hebrew text under products.ar and products.he in js/i18n.js.
   Product names come from Matein; descriptions are SAMPLE text to correct.
   Installers are attached to the GitHub release "setups" (Releases page of this repository), not stored in the repo.
   A product with `soon: true` has no installer yet: its page shows "Coming soon" and the contact email.
   A platform can carry its own `label` (shown instead of the OS) and `version`. */
window.MATEIN = {
  company: "Matein Software Systems",
  tagline: "Innovative Software Solutions",
  email: "softwarematein@gmail.com",
  year: 2026,
  categories: ["Healthcare", "Government", "Engineering", "Tools"],
  /* used when a product has no `requirements` of its own: [label, Windows] */
  requirements: [["Processor", "Intel Core i3 or equivalent"], ["Memory", "4 GB RAM"], ["Disk space", "1 GB free"], ["Display", "1366 × 768 or higher"], ["Internet", "Needed for activation and updates"]],
  products: [
    {
      id: "dentacare", abbr: "Dc", name: "DentaCare", category: "Healthcare", color: "#0b8f9c", kind: "clinic", isNew: false,
      tagline: "Dental clinic management: patients, appointments, X-rays, labs and accounts.",
      headline: "Everything your clinic needs, in one program.",
      description: "Patients, appointments, treatments, X-rays, labs and accounts in one Arabic interface. It runs on the clinic's own computer, so work goes on when the internet is down.",
      version: "3.2.0", released: "2026-12-07",
      platforms: [{ os: "Windows", file: "https://github.com/mateinsoftware/mateinsoftware.github.io/releases/download/setups/DentaCare-Setup-3.2.0.exe", size: "38.0 MB", req: "Windows 10 or 11, 64-bit" }],
      mock: { kpis: [["Today's patients", "24"], ["Chairs in use", "5"], ["Payments due", "7"]], rows: ["Cleaning", "Filling", "Check-up", "Root canal"] },
      /* real screens, taken from the online demo (demo/dentacare.html) */
      hero: "img/dentacare/dashboard.jpg",
      demo: "demo/dentacare.html",
      logins: [["admin", "admin123", "doc"], ["reception", "1234", "rec"]],
      viewer3d: true,
      whatsapp: "972569934309",
      highlights: [
        { title: "A full medical record for every patient.", text: "An FDI tooth chart with treatments, invoices, payments, discounts and the patient's statement.", img: "img/dentacare/tooth-chart.jpg" },
        { title: "Reminders and statements on WhatsApp.", text: "Appointment reminders, account statements and lab orders are ready to send from your computer's WhatsApp in one click.", img: "img/dentacare/whatsapp.jpg" },
        { title: "X-rays inside the program.", text: "Panoramic, periapical, bitewing and CBCT images, and 3D DICOM and STL files. Zoom, rotate and compare without other software.", img: "img/dentacare/xrays.jpg" },
        { title: "Every lab order, tracked.", text: "Follow each crown, bridge and denture by colour, and see at once which orders are late.", img: "img/dentacare/lab-orders.jpg" },
        { title: "Accounts at a glance.", text: "Treatment value, payments collected, expenses and net profit for any period, with export to CSV.", img: "img/dentacare/reports.jpg" },
        { title: "Your data stays safe.", text: "One-file backups, an automatic backup on every close that keeps the last 10, and a safety copy before any restore.", img: "img/dentacare/settings.jpg" }
      ],
      features: [
        { icon: "scan", title: "3D X-ray viewer", text: "View DICOM and STL files in the program: zoom, rotate and inspect X-rays and restorations." },
        { icon: "bell", title: "WhatsApp reminders", text: "Appointment reminders, statements and lab orders, ready in one click from your computer's WhatsApp." },
        { icon: "lock", title: "License tied to the computer", text: "Activated on the main computer and bound to its hardware. Passwords are encrypted, and your data stays on your computer, not on an outside server." },
        { icon: "tooth", title: "Complete medical record", text: "An interactive FDI tooth chart with treatments, invoices, payments, discounts and statements." },
        { icon: "globe", title: "Works without internet", text: "Fast and local. The main computer and the other computers sync over the clinic's network without a server." },
        { icon: "flask", title: "Lab management", text: "Track every crown, bridge and denture by colour, with an alert when a delivery is late." }
      ],
      stats: [["13", "integrated sections"], ["10", "lab work types"], ["6", "X-ray types"], ["6", "appointment statuses"]],
      trial: "The download runs as a full free trial for two months, with every section open. Buy the permanent license to keep using it.",
      gallery: [["dashboard", "Dashboard"], ["patients", "Patients"], ["appointments", "Appointments"], ["tooth-chart", "FDI tooth chart"], ["statement", "Patient statement"], ["whatsapp", "WhatsApp message"], ["xrays", "X-rays"], ["xray-viewer", "X-ray viewer"], ["lab-orders", "Lab orders"], ["inventory", "Inventory"], ["reports", "Financial reports"], ["settings", "Settings and backup"], ["login", "Sign in"]],
      pricing: {
        trial: { title: "Free trial", price: "Free", per: "for two months", items: ["Use the program for two full months", "Every section open to evaluate", "Support on WhatsApp"] },
        full: { badge: "Clinic license", title: "Permanent license", price: "$699", per: "one-time payment", items: ["Permanent activation, no subscriptions", "One license for the whole clinic", "Extra computers need no license", "Medical record and tooth chart", "DICOM / STL viewer", "WhatsApp reminders and statements", "Labs, inventory and reports", "User roles and backups"] },
        compare: { title: "Compared with a monthly subscription", note: "Example: a $100 monthly subscription. Figures are estimates and vary by provider.", rows: [["After 1 year", 1200], ["After 3 years", 3600], ["After 5 years", 6000]], price: 699, money: "${v}" }
      },
      faq: [
        ["How does the free trial work?", "You use the program free for two months at your clinic, with every section. After that it needs the permanent activation key to keep working."],
        ["Is patient data safe?", "Your data is on your own computer, not on a third-party server. Passwords are encrypted and never stored as text, and the license is bound to the main computer's hardware. Reception can't see sensitive financial figures."],
        ["Does it work without internet?", "Yes. It runs fully on your computer. You only need the internet to send WhatsApp messages."],
        ["Windows showed a warning during setup. Is that normal?", "Windows SmartScreen can warn about a new program that isn't digitally signed. Click More info, then Run anyway, to continue."],
        ["How do I connect the reception computer to the doctor's?", "Set one computer as the main computer to show a pairing code, then click Auto search on the other computers and enter the code. No server is needed, and changes sync within seconds."],
        ["How do I move my data or protect it from loss?", "Make a backup in one file at any time. The program also backs up automatically when it closes and keeps the last 10 backups, and a restore saves a safety copy before it replaces your data. To move to a new computer, copy the backup file there and restore it."],
        ["What about technical support?", "Contact us directly on WhatsApp or by email, from the buttons in the pricing section of this page."]
      ]
    },
    {
      id: "municipality", abbr: "Mu", name: "Matein Municipality", category: "Government", color: "#3a5ccc", kind: "ledger", isNew: false,
      tagline: "Citizen services, permits and fees for municipalities.",
      headline: "City services, in one system.",
      description: "Register citizen requests, issue permits and collect fees, with a clear record of every transaction and department.",
      version: "1.3.7", released: "2026-12-07",
      /* two installers: the municipality ERP and the water system (1.3.7) */
      platforms: [{ os: "Windows", label: "Municipality ERP", version: "", file: "https://github.com/mateinsoftware/mateinsoftware.github.io/releases/download/setups/MateinMunicipality-ERP.exe", size: "34.7 MB", req: "Windows 10 or 11, 64-bit" },
                  { os: "Windows", label: "Water System", version: "1.3.7", file: "https://github.com/mateinsoftware/mateinsoftware.github.io/releases/download/setups/MateinMunicipality-Water.System-1.3.7.exe", size: "35.9 MB", req: "Windows 10 or 11, 64-bit" }],
      mock: { title: "Requests", kpis: [["Open requests", "312"], ["Permits this month", "58"], ["Fees collected", "96,400"]], rows: ["REQ-2291  Water connection", "REQ-2290  Building permit", "REQ-2289  Business license", "REQ-2288  Road repair"], status: ["Done", "Open"] },
      highlights: [
        { title: "Every request, tracked.", text: "Follow each citizen request from submission to completion, across departments." },
        { title: "Permits without the paperwork.", text: "Issue building and business permits with fees calculated automatically." },
        { title: "Fees and receipts in order.", text: "Collect payments, print receipts and see daily totals for each cashier." }
      ],
      features: [
        { icon: "user", title: "Citizen requests", text: "Register, assign and follow up service requests." },
        { icon: "doc", title: "Permits and licenses", text: "Building and business permits, with renewals." },
        { icon: "bank", title: "Fee collection", text: "Receipts, payment history and daily closing." },
        { icon: "chart", title: "Reports", text: "Requests, revenue and performance by department." }
      ],
      faq: [["Can several departments use it?", "Yes. Each department sees its own requests, and managers see all of them."]]
    },
    {
      id: "cadcam", abbr: "Cc", name: "Matein CAD&CAM", category: "Engineering", color: "#e8590c", kind: "cad", isNew: true,
      tagline: "Design and manufacturing software for workshops.",
      headline: "From drawing to machine.",
      description: "Draw parts in 2D and 3D, prepare toolpaths and send them to your CNC machines from one application.",
      version: "", released: "", soon: true,
      platforms: [{ os: "Windows", file: "", size: "", req: "Windows 10 or 11, 64-bit" }],
      requirements: [["Processor", "Intel Core i5 or equivalent"], ["Memory", "8 GB RAM"], ["Graphics", "Graphics card with OpenGL 4.0 or later"], ["Disk space", "2 GB free"], ["Display", "1920 × 1080 or higher"]],
      highlights: [
        { title: "Precise 2D and 3D design.", text: "Sketch, dimension and model parts with exact measurements." },
        { title: "Toolpaths, generated.", text: "Create milling and cutting paths and preview them before you run." },
        { title: "Ready for your machines.", text: "Export G-code for common CNC controllers." }
      ],
      features: [
        { icon: "ruler", title: "2D drafting", text: "Lines, arcs, layers and dimensions." },
        { icon: "box", title: "3D modeling", text: "Solid parts from sketches and extrusions." },
        { icon: "path", title: "CAM toolpaths", text: "Milling, drilling and cutting strategies." },
        { icon: "code", title: "G-code export", text: "Output for common CNC controllers." }
      ],
      faq: [["Which machines does it support?", "It exports standard G-code. Contact us to check your machine's controller."]]
    },
    {
      id: "smartcon", abbr: "Sc", name: "SmartCon", category: "Engineering", color: "#b86e00", kind: "stock", isNew: false,
      tagline: "Projects, sites and costs for contractors.",
      headline: "Every site, under control.",
      description: "Plan projects, track materials and labor on each site, and compare costs with the budget as work goes on.",
      version: "2.3", released: "2026-12-07",
      platforms: [{ os: "Windows", file: "https://github.com/mateinsoftware/mateinsoftware.github.io/releases/download/setups/SmartCon_Setup_V2.3.exe", size: "33.4 MB", req: "Windows 10 or 11, 64-bit" }],
      mock: { title: "Projects", kpis: [["Active projects", "14"], ["Sites", "9"], ["Over budget", "2"]], chart: "Spending this week", rows: ["Cement 50 kg", "Steel rebar 12 mm", "Sand m³", "Concrete blocks", "Tiles m²", "Paint 18 L"] },
      highlights: [
        { title: "Budget against actual, live.", text: "See what each project has spent against its budget at any moment." },
        { title: "Materials where they're needed.", text: "Track deliveries and use of materials on every site." },
        { title: "Progress from the field.", text: "Record daily progress and site reports with photos." }
      ],
      features: [
        { icon: "cal", title: "Projects and stages", text: "Plan stages, quantities and schedules." },
        { icon: "truck", title: "Materials", text: "Deliveries, stock and use on each site." },
        { icon: "user", title: "Labor and subcontractors", text: "Attendance, contracts and payments." },
        { icon: "chart", title: "Cost reports", text: "Budget, actual cost and remaining for each project." }
      ],
      faq: [["Can I manage several projects?", "Yes. Each project has its own budget, sites and reports."]]
    },
    {
      id: "lab", abbr: "Lb", name: "MateinLap", category: "Healthcare", color: "#7048e8", kind: "stock", isNew: false,
      tagline: "Laboratory management: samples, results and reports.",
      headline: "Results, ready faster.",
      description: "Register samples, enter results with reference ranges and deliver clear reports to patients and doctors.",
      version: "1.1.4", released: "2026-12-07",
      platforms: [{ os: "Windows", file: "https://github.com/mateinsoftware/mateinsoftware.github.io/releases/download/setups/MateinLap-Setup-1.1.4.exe", size: "57.4 MB", req: "Windows 10 or 11, 64-bit" }],
      mock: { title: "Samples", kpis: [["Samples today", "86"], ["Pending", "19"], ["Ready", "67"]], chart: "Samples this week", rows: ["CBC", "Lipid profile", "HbA1c", "Vitamin D", "Liver function", "Urinalysis"] },
      highlights: [
        { title: "From sample to report.", text: "Track every sample with barcodes, from collection to final result." },
        { title: "Results with reference ranges.", text: "Values outside the normal range are flagged as you enter them." },
        { title: "Reports patients can read.", text: "Print or send reports on your lab's letterhead." }
      ],
      features: [
        { icon: "scan", title: "Sample tracking", text: "Barcode labels and sample status." },
        { icon: "flask", title: "Test catalog", text: "Tests, panels, units and reference ranges." },
        { icon: "list", title: "Result entry", text: "Fast entry with abnormal values flagged." },
        { icon: "bank", title: "Billing", text: "Patient invoices and insurance claims." }
      ],
      faq: [["Does it print barcode labels?", "Yes, on standard label printers."]]
    },
    {
      id: "maternity", abbr: "Mt", name: "Matein Maternity", category: "Healthcare", color: "#d6336c", kind: "clinic", isNew: false,
      tagline: "Pregnancy follow-up and maternity clinic management.",
      headline: "Care for every stage of pregnancy.",
      description: "Follow each pregnancy from the first visit to delivery, with visit records, test results and due-date tracking.",
      version: "", released: "", soon: true,
      platforms: [{ os: "Windows", file: "", size: "", req: "Windows 10 or 11, 64-bit" }],
      mock: { kpis: [["Visits today", "18"], ["Due this month", "11"], ["High risk", "3"]], rows: ["Week 12 visit", "Ultrasound", "Week 28 visit", "Lab results"] },
      highlights: [
        { title: "Each pregnancy, week by week.", text: "Gestational age and due date are calculated and shown at every visit." },
        { title: "Visits and tests in one file.", text: "Measurements, ultrasound notes and lab results in the mother's record." },
        { title: "Reminders before each visit.", text: "Mothers are reminded of their next appointment." }
      ],
      features: [
        { icon: "user", title: "Pregnancy records", text: "History, visits and risk factors." },
        { icon: "clock", title: "Due-date tracking", text: "Gestational age calculated automatically." },
        { icon: "cal", title: "Appointments", text: "Visit schedule with reminders." },
        { icon: "doc", title: "Reports", text: "Visit summaries for the mother and the doctor." }
      ],
      faq: [["Is the due date calculated automatically?", "Yes, from the date of the last period or from the ultrasound."]]
    },
    {
      id: "license", abbr: "Lm", name: "License Manager", category: "Tools", color: "#2f3e5c", kind: "people", isNew: false,
      tagline: "Issue, activate and renew licenses for Matein software.",
      headline: "Every license, in one place.",
      description: "Create license keys for customers, activate them on their computers and see which ones need renewal.",
      version: "", released: "", soon: true,
      platforms: [{ os: "Windows", file: "", size: "", req: "Windows 10 or 11, 64-bit" }],
      mock: { title: "Licenses", kpis: [["Active licenses", "1,204"], ["Expiring soon", "37"], ["New this month", "58"]], rows: ["Al Noor Clinic", "Bayt Dental", "City Lab", "Sahel Contracting", "Qamar Clinics", "North Municipality"], status: ["Active", "Expiring"] },
      highlights: [
        { title: "Keys in seconds.", text: "Generate license keys for any Matein product and edition." },
        { title: "Activation you can see.", text: "Know which computer each license is activated on." },
        { title: "Renewals on time.", text: "See licenses that are about to expire and renew them." }
      ],
      features: [
        { icon: "key", title: "License keys", text: "Create keys by product, edition and term." },
        { icon: "lock", title: "Activations", text: "Activate, move or deactivate computers." },
        { icon: "bell", title: "Renewals", text: "Expiry alerts and renewal history." },
        { icon: "user", title: "Customers", text: "Customer list with their licenses." }
      ],
      faq: [["Who is it for?", "For Matein's team and resellers who issue and manage licenses for customers."]]
    }
  ]
};
