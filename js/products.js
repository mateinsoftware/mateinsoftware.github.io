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
  categories: ["Healthcare", "Government", "Engineering"],
  /* used when a product has no `requirements` of its own: [label, Windows] */
  requirements: [["Processor", "Intel Core i3 or equivalent"], ["Memory", "4 GB RAM"], ["Disk space", "1 GB free"], ["Display", "1366 × 768 or higher"], ["Internet", "Needed for activation and updates"]],
  products: [
    {
      id: "dentacare", logo: "img/logos/dentacare.png", abbr: "Dc", name: "DentaCare", category: "Healthcare", color: "#0b8f9c", kind: "clinic", isNew: false,
      tagline: "Dental clinic management: appointments, patient charts and billing.",
      headline: "Every smile, on schedule.",
      description: "Book appointments, chart treatments tooth by tooth and bill visits from one place. Built for dental clinics of any size.",
      version: "3.8.0", released: "2026-12-16",
      video: { src: "video/dentacare-ar.mp4", poster: "video/dentacare-poster-ar.jpg", title: "See how DentaCare works", sub: "From adding a patient to payments and reports, in two minutes. On-screen text is in Arabic." },
      requirements: [["Processor", "Intel Core i3 or equivalent"], ["Memory", "4 GB RAM"], ["Disk space", "1 GB free"], ["Display", "1366 × 768 or higher"], ["Internet", "Not required to work or activate. Only for optional features such as WhatsApp and Google Drive backup"]],
      notes: ["Realistic dental chart and priced treatment plans to print or send by WhatsApp.", "Price list, insurance, tax invoices, salaries and a debts page.", "Stock is deducted automatically with treatments.", "Permissions for each user and a change log.", "Daily backup to the clinic's own Google Drive.", "Android app for clinic staff."],
      platforms: [{ os: "Windows", file: "downloads/DentaCare-Setup-3.8.0.exe", size: "39.4 MB", req: "Windows 10 or 11, 64-bit", notes: ["Updating from an older version? Back up first, then update the main computer before the others."], sha256: "206a6c9b9258acd9572195bb204f711eed0b82b401b83450912daa455361329b", shaNote: "Windows may show an \"Unknown publisher\" warning because the file isn't digitally signed yet. Download it only from this page; you can compare its SHA-256 fingerprint:" }, { os: "Android", label: "Android app", version: "2.0.0", released: "2026-12-16", file: "downloads/DentaCare-Android-2.0.0.apk", size: "4.6 MB", req: "Android 8 or newer", notes: ["Needs DentaCare 3.8.0 on the clinic's main computer.", "If you have an earlier copy of the app, send its pending entries and uninstall it first, then pair the phone with the clinic again.", "Installed from outside Google Play, so Android may ask you to allow it."] }],
      /* real dashboard shown inside the laptop (home page and product page) */
      screen: "img/dentacare-dashboard.jpg",
      mock: { kpis: [["Today's patients", "24"], ["Appointments", "18"], ["Payments due", "7"]], rows: ["Cleaning", "Filling", "Check-up", "Root canal"] },
      phoneShot: "img/dentacare/phone-today.jpg",
      brochure: { file: "downloads/DentaCare-Brochure-AR.pdf", label: "Download the brochure (PDF)", meta: "6 pages, 1.4 MB, in Arabic" },
      shots: { title: "The real program.", note: "Real screenshots with made-up data.", items: [
        { img: ["img/dentacare/dashboard.jpg"], size: [[1600, 900]], wide: true, cap: "Dashboard: today's appointments, revenue and debts on one screen.", alt: ["DentaCare dashboard with today's appointments, monthly revenue, patient debts and a revenue chart"] },
        { img: ["img/dentacare/chart.jpg"], size: [[1600, 900]], cap: "The dental chart and treatment plan for each patient.", alt: ["DentaCare tooth chart with treatments marked on the teeth and the treatment plan table"] },
        { img: ["img/dentacare/debts.jpg"], size: [[1600, 782]], cap: "Debts: the amount, its age, the last payment and the next due date.", alt: ["DentaCare debts page with each patient's balance, debt age, last payment and next due date"] },
        { img: ["img/dentacare/model3d.jpg"], size: [[1000, 725]], cap: "3D STL models inside the patient's file.", alt: ["A 3D tooth model opened from an STL file in DentaCare"] },
        { img: ["img/dentacare/phone-today.jpg", "img/dentacare/phone-patient.jpg"], size: [[540, 1200], [540, 1200]], phones: true, cap: "The phone app for dentists and staff.", alt: ["DentaCare phone app: today's appointments", "DentaCare phone app: a patient's file"] }] },
      day: { title: "A patient's day at the clinic.", steps: [["cal", "Appointment", "Book with the dentist; the program prevents clashes in their schedule."], ["tooth", "Treatment", "Click the tooth on the chart and the price is filled in from your price list."], ["bank", "Payment", "Cash, card, transfer or cheque; the balance is worked out by itself."], ["bell", "Follow-up", "A WhatsApp reminder of the appointment or the debt. The program prepares the message and you send it."]] },
      data: { title: "Your data is protected.", cards: [["lock", "It stays with you", "The data is on the clinic's computer and is not uploaded to a server of ours."], ["clock", "Automatic backup", "When the program closes, and the last 10 copies are kept on the computer."], ["cloud", "Google Drive, if you want", "A daily copy to the clinic's own account, X-rays included."]] },
      start: { title: "Start in three steps.", steps: [["down", "Install", "Download the program and start the trial right away."], ["clock", "Try", "30 days with every feature."], ["key", "Activate", "Send the computer ID from the program on WhatsApp, and paste the key you receive."]] },
      metaDesc: "Works without the internet. Appointments, treatments, payments and reports, with an annual subscription or a lifetime licence. Free 30-day trial.",
      whatsapp: { number: "972569934309", shown: "+972 56-993-4309", text: "Hello, I'd like to know more about DentaCare" },
      licence: { title: "Choose what suits your clinic.", shared: "Both licences include the extra computers and phones connected to the main computer.", note: "Both come after a full free 30-day trial. For prices, message us on WhatsApp.",
        cards: [["Annual subscription", "All features for one year. When it ends you have a week's grace to renew; after that the program works read-only and your data stays saved."],
                ["Lifetime licence", "Pay once and it never expires. Tied to the clinic's main computer. Includes support and updates for one year; the program keeps working after that."]] },
      highlights: [
        { title: "Works without the internet.", text: "All daily work runs on the clinic's computer, and your patients' data stays there. The clinic doesn't stop when the internet goes down." },
        { title: "A realistic dental chart.", text: "Click a tooth and record the treatment; it shows on the chart itself. For permanent and baby teeth." },
        { title: "Treatment plans with prices.", text: "Print them or prepare them for WhatsApp. An item only counts as the patient's debt once it is carried out." },
        { title: "The clinic on your phone.", text: "An Android app for clinic staff, with each user's own permissions." }
      ],
      features: [
        { icon: "cal", title: "Appointments", text: "An appointment per dentist with clash prevention, and tomorrow's reminders prepared for WhatsApp." },
        { icon: "scan", title: "Treatments and X-rays", text: "A full record for every patient, with X-ray images, DICOM files and STL models." },
        { icon: "flask", title: "Prescriptions", text: "Print as PDF, with alerts for allergies and chronic conditions." },
        { icon: "bank", title: "Payments and debts", text: "Each patient's balance, debt age, due date and account statement." },
        { icon: "doc", title: "Invoices and insurance", text: "Tax invoices with sequential numbers, and insurance company claims." },
        { icon: "list", title: "Cheques", text: "A cheque register with reminders before the due date; a returned cheque turns back into debt automatically." },
        { icon: "tooth", title: "Dental labs", text: "Lab orders, payments to the lab and what is still owed." },
        { icon: "box", title: "Stock", text: "Materials deducted automatically with each treatment, with alerts for low stock and expiry." },
        { icon: "user", title: "Salaries and dentists' shares", text: "Monthly salaries and advances, and each dentist's share of their treatments." },
        { icon: "chart", title: "Reports", text: "Income, expenses and net profit for any period." },
        { icon: "lock", title: "Permissions and change log", text: "Choose what each user sees, and know who changed what and when." },
        { icon: "cloud", title: "Backup", text: "Restore from a local copy or from Google Drive." }
      ],
      faq: [["Can several dentists use it?", "Yes. Each appointment and treatment carries the dentist's name, the program prevents clashes in their schedule, and every user has their own permissions."],
            ["Does it need the internet?", "No. It works and activates without the internet. It is only needed for optional features such as sending on WhatsApp and backing up to Google Drive, and for using the phone app outside the clinic."],
            ["What happens when the trial ends?", "The program asks for an activation key, and your data stays saved."],
            ["How do I move to a new computer?", "Restore the backup on it, X-rays included, and contact us for a new key."],
            ["Does it work on more than one computer in the clinic?", "Yes. A main computer, extra computers and phones on one network, under the main computer's licence."]]
    },
    {
      id: "municipality", logo: "img/logos/municipality.png", abbr: "Mu", name: "Matein Municipality", category: "Government", color: "#3a5ccc", kind: "ledger", isNew: false,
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
      version: "", released: "", soon: true, paused: true,
      platforms: [{ os: "Windows", file: "", size: "", req: "Windows 10 or 11, 64-bit" }],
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
      id: "lab", logo: "img/logos/mateinlap.svg", abbr: "Lb", name: "MateinLap", category: "Healthcare", color: "#0f766e", kind: "stock", isNew: false,
      screen: "img/mateinlap/dashboard.jpg", noPhone: true,
      requirements: [["Processor", "Intel Core i3 or equivalent"], ["Memory", "4 GB RAM"], ["Disk space", "1 GB free"], ["Display", "1366 × 768 or higher"], ["Internet", "Not needed to run or activate; needed for updates and WhatsApp"]],
      tagline: "Dental lab management: orders, clinics and accounts.",
      headline: "Every case, on time.",
      description: "Track every work order from the clinic to delivery, keep each clinic's account and cheques in order, and see late work at a glance. It runs on your lab's own computers, without the internet.",
      version: "1.1.4", released: "2026-12-07",
      platforms: [{ os: "Windows", file: "https://github.com/mateinsoftware/mateinsoftware.github.io/releases/download/setups/MateinLap-Setup-1.1.4.exe", size: "57.4 MB", req: "Windows 10 or 11, 64-bit" }, { os: "Android", label: "Android app (test version)", version: "1.1.0", released: "2026-12-16", file: "downloads/MateinLap-Android-1.1.0.apk", size: "5.5 MB", req: "Android 8 or newer", notes: ["Works with MateinLap 1.1.4, set as the main computer.", "Installed from outside Google Play, so Android may ask you to allow it."] }],
      mock: { title: "Lab dashboard", kpis: [["Clinics", "8"], ["Active orders", "12"], ["Late orders", "1"]], chart: "Deliveries this week", rows: ["Zirconia crown", "Bridge", "Veneer", "Partial denture", "Night guard", "Inlay / Onlay"] },
      highlights: [
        { img: "img/mateinlap/orders.jpg", title: "Every order, by status.", text: "From new and in design to quality control and ready for delivery, with late orders highlighted." },
        { img: "img/mateinlap/order-details.jpg", title: "The whole case in one form.", text: "Clinic, technician, work type, tooth numbers, shade, delivery date and price." },
        { img: "img/mateinlap/clinics.jpg", title: "Clinic accounts and balances.", text: "Payments by cash, card, transfer or cheque, with statements as PDF or ready to send on WhatsApp." },
        { img: "img/mateinlap/cheques.jpg", title: "Cheques with reminders.", text: "Incoming and outgoing cheques, due dates, a photo of each cheque and a reminder before it falls due." },
        { img: "img/mateinlap/suppliers.jpg", title: "Suppliers and materials.", text: "Received invoices update your stock, with supplier payments and statements for any period." },
        { img: "img/mateinlap/reports.jpg", title: "Financial reports.", text: "Revenue, expenses, clinic balances and net cash flow for any period, as PDF or CSV." }
      ],
      features: [
        { icon: "tooth", title: "Work types", text: "Zirconia, ceramic and metal-ceramic crowns, bridges, veneers, dentures, night guards, orthodontic appliances and more." },
        { icon: "user", title: "Technicians and departments", text: "Each one's current and past work, and its value." },
        { icon: "box", title: "Materials and stock", text: "Stock levels with a low-stock limit, updated when invoices arrive." },
        { icon: "doc", title: "Expenses", text: "Record rent, bills and other expenses by period." },
        { icon: "mail", title: "Ready for WhatsApp", text: "Order details and statements prepared as a WhatsApp message; you press send." },
        { icon: "lock", title: "Users and permissions", text: "Manager and employee accounts, prices hidden from employees by default, and an activity log." },
        { icon: "globe", title: "Local network", text: "No internet needed. Several computers connect over your local network with an encrypted connection." },
        { icon: "cloud", title: "Backup", text: "Backup and restore, with optional automatic backup on closing." }
      ],
      faq: [
        ["What language is the program in?", "The interface is in Arabic, right to left."],
        ["Does it need the internet?", "No. Data stays on your lab's main computer. Other computers connect over the local network while the main computer is on with the program open."],
        ["Does it send WhatsApp messages by itself?", "No. It prepares the message and you press send."]
      ]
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
    }
  ]
};
