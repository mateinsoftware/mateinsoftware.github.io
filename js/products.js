/* Matein Software Systems — site data.
   Every product page, menu, card and download row is built from this file.
   To add a program: copy one object in `products`, change its fields, then copy
   products/dentacare.html to products/<id>.html and set data-product="<id>" in it.
   Add its Arabic and Hebrew text under products.ar and products.he in js/i18n.js.
   Product names come from Matein; descriptions are SAMPLE text to correct.
   Installers are attached to the GitHub release "setups" (Releases page of this repository), not stored in the repo.
   A product with `soon: true` has no installer yet: its page shows "Coming soon" and the contact email.
   A product with `hidden: true` appears nowhere on the site (see the last line). To show Matein CAD&CAM again once it is ready:
   remove its `hidden`, and restore products/cadcam.html and the sitemap entries from git history (commit 0a7236c).
   A platform can carry its own `label` (shown instead of the OS) and `version`. */
window.MATEIN = {
  company: "Matein Software Systems",
  tagline: "Innovative Software Solutions",
  email: "softwarematein@gmail.com",
  year: 2026,
  categories: ["Healthcare", "Retail", "Government"],
  /* used when a product has no `requirements` of its own: [label, Windows] */
  requirements: [["Processor", "Intel Core i3 or equivalent"], ["Memory", "4 GB RAM"], ["Disk space", "1 GB free"], ["Display", "1366 × 768 or higher"], ["Internet", "Needed for activation and updates"]],
  products: [
    {
      id: "dentacare", navy: ["highlights", "day", "features", "licence"], titleTag: "Dental clinic management software", logo: "img/logos/dentacare.png", abbr: "Dc", name: "DentaCare", category: "Healthcare", color: "#0b8f9c", neon: "#1fe5d0", kind: "clinic", isNew: false,
      tagline: "Dental clinic management: appointments, patient charts and billing.",
      headline: "Every smile, on schedule.",
      description: "Book appointments, chart treatments tooth by tooth and bill visits from one place. Built for dental clinics of any size.",
      version: "4.0.0", released: "2026-12-30",
      video: { src: "video/dentacare-ar.mp4?v=4", poster: "video/dentacare-poster-ar.jpg?v=2", title: "See how DentaCare works", sub: "Step by step, from adding a patient to payments and reports. On-screen text is in Arabic." },
      requirements: [["Processor", "Intel Core i3 or equivalent"], ["Memory", "4 GB RAM"], ["Disk space", "1 GB free"], ["Display", "1366 × 768 or higher"], ["Internet", "Not required to work or activate. Only for optional features such as WhatsApp and Google Drive backup"]],
      notes: ["Google Drive backup is now light: all data (patients, appointments, treatments, finances) without X-ray images. Restoring it leaves the images on the computer untouched.", "Backups saved on the computer or a USB stick are still complete, images included.", "A clear message when an X-ray image file is not on the computer.", "The X-rays icon now shows on Windows 10.", "More of the English interface is translated: the X-rays page, and Google Drive and password recovery messages."],
      notesPrev: [{ v: "3.9.0", notes: ["Password recovery: a doctor who forgets the password proves the saved email is theirs by signing in on Google's page, then sets a new password.", "Recovery works on the main computer, for administrator accounts, with an internet connection and a Google account. The email must have been saved in Settings beforehand, or Google Drive backup already linked.", "Client computers: fixed a fault that stopped the login screen from opening.", "With English selected, the whole login screen is now in English."] }, { v: "3.8.1", notes: ["With English selected, the whole Settings page is now in English.", "Operating mode window: the server address and pairing code fields now show in full on client computers."] }, { v: "3.8.0", notes: ["Realistic dental chart and priced treatment plans to print or send by WhatsApp.", "Price list, insurance, tax invoices, salaries and a debts page.", "Stock is deducted automatically with treatments.", "Permissions for each user and a change log.", "Daily backup to the clinic's own Google Drive.", "Android app for clinic staff."] }],
      platforms: [{ os: "Windows", file: "downloads/DentaCare-Setup-4.0.0.exe", size: "39.4 MB", req: "Windows 10 or 11, 64-bit", notes: ["Updating from an older version? Back up first, update the main computer first, then update every client computer too.", "Before updating, save a full backup on an external drive. Older Drive backups that hold images are replaced by light ones within about a week.", "Update every computer. Do not restore a 4.0.0 Google Drive backup with 3.9.0 or older: it removes the images on that computer.", "A client computer still on 3.8.1 may show \"You must log in first\" and not open the login screen. Installing 4.0.0 on it fixes this."], sha256: "3744afed37e308153e40b703f02f81e75f04c386aab0f862a4c9c1ab73082e6d", shaNote: "Windows may show an \"Unknown publisher\" warning because the file isn't digitally signed yet. Download it only from this page; you can compare its SHA-256 fingerprint:" }, { os: "Android", label: "Android app", version: "2.0.0", released: "2026-12-16", file: "downloads/DentaCare-Android-2.0.0.apk", size: "4.6 MB", req: "Android 8 or newer", notes: ["Needs DentaCare 3.8.0 or later on the clinic's main computer.", "If you have an earlier copy of the app, send its pending entries and uninstall it first, then pair the phone with the clinic again.", "Installed from outside Google Play, so Android may ask you to allow it."] }],
      /* real dashboard shown inside the laptop (home page and product page) */
      screen: "img/dentacare-dashboard.jpg",
      mock: { kpis: [["Today's patients", "24"], ["Appointments", "18"], ["Payments due", "7"]], rows: ["Cleaning", "Filling", "Check-up", "Root canal"] },
      reel: { src: "video/dentacare-reel-ar.mp4", poster: "video/dentacare-reel-poster-ar.jpg", title: "Your clinic before and after DentaCare", note: "The scenes are computer-generated. The program screens are real, with fictional data. Text in Arabic." },
      brochure: { file: "downloads/DentaCare-Brochure-AR.pdf", label: "Download the brochure (PDF)", meta: "7 pages, 1.7 MB, in Arabic" },
      shots: { title: "The real program.", note: "Real screenshots with made-up data.", items: [
        { img: ["img/dentacare/dashboard.jpg"], size: [[1600, 900]], wide: true, cap: "Dashboard: today's appointments, revenue and debts on one screen.", alt: ["DentaCare dashboard with today's appointments, monthly revenue, patient debts and a revenue chart"] },
        { img: ["img/dentacare/chart.jpg"], size: [[1600, 900]], cap: "The dental chart and treatment plan for each patient.", alt: ["DentaCare tooth chart with treatments marked on the teeth and the treatment plan table"] },
        { img: ["img/dentacare/debts.jpg"], size: [[1600, 782]], cap: "Debts: the amount, its age, the last payment and the next due date.", alt: ["DentaCare debts page with each patient's balance, debt age, last payment and next due date"] },
        { img: ["img/dentacare/model3d.jpg"], size: [[1000, 725]], cap: "3D STL models inside the patient's file.", alt: ["A 3D tooth model opened from an STL file in DentaCare"] },
        { img: ["img/dentacare/phone-today.jpg", "img/dentacare/phone-patient.jpg"], size: [[540, 1200], [540, 1200]], phones: true, cap: "The phone app for dentists and staff.", alt: ["DentaCare phone app: today's appointments", "DentaCare phone app: a patient's file"] }] },
      day: { title: "A patient's day at the clinic.", steps: [["cal", "Appointment", "Book with the dentist; the program prevents clashes in their schedule."], ["tooth", "Treatment", "Click the tooth on the chart and the price is filled in from your price list."], ["bank", "Payment", "Cash, card, transfer or cheque; the balance is worked out by itself."], ["bell", "Follow-up", "A WhatsApp reminder of the appointment or the debt. The program prepares the message and you send it."]] },
      messages: {"line": "Ready WhatsApp messages that protect your income and remind patients of their appointments.", "title": "Messages that protect your income and bring you closer to your patients.", "lead": "DentaCare writes each patient's message for you, with their name, balance and appointment. You send it from the clinic's WhatsApp with one click: no messaging subscription and no fee per message.", "imgs": [["img/dentacare/msg-reminder.png", [1080, 604], "Tomorrow's appointment reminder"], ["img/dentacare/msg-debt.png", [1080, 886], "Debt reminder"], ["img/dentacare/msg-statement.png", [1080, 1884], "Account statement"]], "sendT": "What the program sends", "items": [["cal", "Tomorrow's appointments", "A ready list of tomorrow's patients, each message with the name, date and time. The program remembers who was already reminded and asks again if the appointment changes."], ["bank", "Debt reminder", "The remaining balance, the agreed payment date and any bounced cheques. It ends politely: \"If you have already paid, please ignore this message.\""], ["doc", "Detailed statement", "Every treatment with its date, tooth and price, then discount, insurance and payments, and finally the balance."], ["list", "Treatment plan first", "The patient sees the plan and its prices and agrees before treatment starts."], ["flask", "Prescriptions and lab orders", "The prescription goes to the patient and the order to the lab, and the program records that the order was sent."], ["user", "Bulk messages", "To all patients or only orthodontic patients, each message with the patient's own name. The program keeps a record of who received it and who was skipped."]], "whyT": "Why it matters", "why": [["doc", "Clear money matters for both sides", "The dentist is paid on time and the patient knows exactly what they owe, so there are fewer disputes over figures. The WhatsApp chat keeps a written record of what was sent and when."], ["bank", "Saves money", "No SMS subscription and no fee per message. A patient who is reminded is less likely to forget, so the chair isn't left empty."], ["user", "A stronger bond with patients", "The message carries the patient's name and comes from the clinic's own number, so they can reply directly. A gentle reminder shows the clinic cares."], ["lock", "You stay in control", "You review and edit every message before sending it. Nothing is sent without you knowing."]], "note": "WhatsApp and internet are needed only on the clinic computer that sends the messages. The rest of the program works offline. Examples use made-up data; the messages are in Arabic."},
      cheques: {"line": "Cheque reminders before the due date; returned cheques go back onto the patient's balance.", "title": "Your cheques, under control.", "lead": "Cheques from patients and cheques to suppliers in one register, sorted by due date.", "items": [["bell", "Reminder before the due date", "When you open the program, it shows incoming and outgoing cheques due today or tomorrow."], ["list", "Complete details", "Cheque number, bank, branch, account holder and due date, plus its status: pending, cashed, returned or cancelled."], ["bank", "Returned cheques aren't lost", "A returned or cancelled cheque shows in red, isn't counted as income, and goes back onto the patient's balance. The debt message reminds them of it."], ["user", "In each patient's file", "All of a patient's cheques in one window, and every change to them is kept in the change log."]]},
      data: { title: "Your data is protected.", cards: [["lock", "It stays with you", "The data is on the clinic's computer and is not uploaded to a server of ours."], ["clock", "Automatic backup", "When the program closes, and the last 10 copies are kept on the computer."], ["cloud", "Google Drive, if you want", "A light daily copy to the clinic's own account: all data, without X-ray images."]] },
      start: { title: "Start in three steps.", steps: [["down", "Install", "Download the program and start the trial right away."], ["clock", "Try", "30 days with every feature."], ["key", "Activate", "Send the computer ID from the program on WhatsApp, and paste the key you receive."]] },
      metaDesc: "Works without the internet. Appointments, treatments, payments and reports, with an annual subscription or a lifetime licence. Free 30-day trial.",
      whatsapp: { number: "972569934309", shown: "+972 56-993-4309", text: "Hello, I'd like to know more about DentaCare" },
      licence: { title: "Choose what suits your clinic.", shared: "Both licences include the extra computers and phones connected to the main computer.", note: "All plans come after a full free 30-day trial. Prices are in US dollars.", pricing: {"sub": "Start with a full free 30-day trial, then activate the plan that suits you.", "cta": "Order on WhatsApp", "wa": "Hello, I'd like to activate DentaCare: {plan} (${price})", "line": "Activation from $249 a year, or $899 for a lifetime licence", "faq": ["How much does DentaCare cost?", "One year: $249. Two years: $449. Lifetime licence: $899, paid once. Every plan comes after a full free 30-day trial."], "plans": [{"name": "One year", "price": 249, "term": "for one year", "per": "About $21 a month", "items": ["Every feature", "Extra computers and phones on the main computer's licence", "A week's grace to renew when it ends", "Your data stays saved if you don't renew"]}, {"name": "Two years", "price": 449, "term": "for two years", "per": "About $19 a month", "save": "Save $49", "items": ["Every feature", "Extra computers and phones on the main computer's licence", "Two full years with no renewal in between", "$49 less than renewing every year", "A week's grace to renew when it ends"]}, {"name": "Lifetime licence", "price": 899, "term": "one-time payment", "per": "Never expires", "badge": "Best value", "featured": true, "items": ["Every feature", "Extra computers and phones on the main computer's licence", "Support and updates for the first year; the program keeps working after that", "Costs less than four years of the annual plan", "Tied to the clinic's main computer"]}]},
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
            ["How do I move to a new computer?", "Restore your full backup from the USB stick or external drive, X-rays included, and contact us for a new key."],
            ["Does it work on more than one computer in the clinic?", "Yes. A main computer, extra computers and phones on one network, under the main computer's licence."]]
    },
    {
      id: "municipality", help: "demo", titleTag: "Municipal services software", logo: "img/logos/municipality.png", abbr: "Mu", name: "Matein Municipality", category: "Government", color: "#3a5ccc", neon: "#6f9bff", kind: "ledger", isNew: false,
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
      id: "cadcam", titleTag: "Design and manufacturing software", abbr: "Cc", name: "Matein CAD&CAM", category: "Engineering", color: "#e8590c", neon: "#ff8038", kind: "cad", isNew: true,
      tagline: "Design and manufacturing software for workshops.",
      headline: "From drawing to machine.",
      description: "Draw parts in 2D and 3D, prepare toolpaths and send them to your CNC machines from one application.",
      version: "", released: "", soon: true, hidden: true,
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
      id: "lab", titleTag: "Dental lab management software", logo: "img/logos/mateinlap.svg", abbr: "Lb", name: "MateinLap", category: "Healthcare", color: "#0f766e", neon: "#2fe6a8", kind: "stock", isNew: false,
      screen: "img/mateinlap/dashboard.jpg",
      requirements: [["Processor", "Intel Core i3 or equivalent"], ["Memory", "4 GB RAM"], ["Disk space", "1 GB free"], ["Display", "1366 × 768 or higher"], ["Internet", "Not needed to run or activate; needed for updates and WhatsApp"]],
      tagline: "Dental lab management: orders, clinics and accounts.",
      headline: "Every case, on time.",
      description: "Track every work order from the clinic to delivery, keep each clinic's account and cheques in order, and see late work at a glance. It runs on your lab's own computers, without the internet.",
      version: "1.1.4", released: "2026-12-07",
      platforms: [{ os: "Windows", file: "https://github.com/mateinsoftware/mateinsoftware.github.io/releases/download/setups/MateinLap-Setup-1.1.4.exe", size: "57.4 MB", req: "Windows 10 or 11, 64-bit" }, { os: "Android", label: "Android app", version: "1.1.0", released: "2026-12-16", file: "downloads/MateinLap-Android-1.1.0.apk", size: "5.5 MB", req: "Android 8 or newer", notes: ["Works with MateinLap 1.1.4, set as the main computer.", "Installed from outside Google Play, so Android may ask you to allow it."] }],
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
      id: "maternity", navy: ["highlights", "app", "faq"], help: "demo", titleTag: "Maternity hospital management system", logo: "img/logos/maternity.png", abbr: "Mt", name: "Matein Maternity", category: "Healthcare", color: "#c2185b", neon: "#ff5c9d", kind: "clinic", isNew: true,
      tagline: "A complete system for maternity hospitals and birth centres, from reception to the delivery room.",
      headline: "The whole hospital in one program.",
      description: "From the first antenatal visit to the delivery room and the newborn's file: appointments, laboratory, ultrasound, beds, theatre, pharmacy and accounts in one program.",
      version: "0.5.6", released: "2026-12-27",
      video: { src: "video/matein-maternity-ar.mp4?v=4", poster: "video/maternity-poster-ar.jpg?v=2", title: "See how Matein Maternity works", sub: "From reception to the delivery room, in 2:42: the new look, messages, speed, settings, backup on the computer and to Google Drive, and linking PCs and phones. On-screen text is in Arabic; names and data are fictitious." },
      requirements: [["Installation", "Administrator rights"], ["Display", "1366 × 768 or larger"], ["Internet", "Not needed to run; only for WhatsApp, Google Drive and downloading updates"], ["Local network", "Optional, main PC: ports TCP 8781 and UDP 8782, opened by the installer when that option is ticked"]],
      notes: ["The program asks the administrator to choose their own password at first sign-in.", "Fix: after changing a password on a secondary PC, the connection to the main PC now recovers from a network drop.", "Install it over the previous version; the data and activation stay. Update the main PC and the secondary PCs together."],
      notesPrev: [{ v: "0.5.5", notes: ["Activate the program with a licence key, requested through a ready WhatsApp message from the activation window.", "A notice before a subscription ends.", "Install it over the previous version and the data stays; older versions are trial-only."] }, { v: "0.5.4", notes: ["Faster network when many devices work together: quicker sign-in at the start of a shift, and pregnancy risk indicators update on secondary PCs without delay.", "Fix: the Google Drive restore window now selects the latest backup automatically.", "Update the main PC and the secondary PCs together."] }, { v: "0.5.3", notes: ["Internal messages between users.", "The new glass look and the hospital logo on printouts.", "Speed with 50,000 patient files.", "Update the main PC and the secondary PCs together to 0.5.3 for messages to work."] }],
      dlSub: "Free 30-day trial. Contact us for a licence.",
      trialA: "Yes. The download is a free 30-day trial. Contact us for a licence.",
      contact: true,
      platforms: [{ os: "Windows", file: "downloads/MateinMaternity-Setup-0.5.6.exe", size: "29.5 MB", req: "Windows 10 or 11, 64-bit", sha256: "9d90385419db49a6d65a647a9d05f703e2f0970375232f494f07a4f5ec5b0b69", shaNote: "The installer is not code-signed, so Windows SmartScreen may warn: \"More info\" then \"Run anyway\". Download it only from this page; you can compare its SHA-256 fingerprint:" }, { os: "Android", label: "Android app", version: "0.5.2", released: "2026-12-18", file: "downloads/MateinMaternity-Android-0.5.2.apk", size: "4.4 MB", req: "Android 8.0 or later", notes: ["The Android app is unchanged in 0.5.6 and works with the new program as is.", "It needs the Windows program running as the main PC on the same hospital network; the app does not work on its own.", "Installed directly from the file (not on Google Play): allow installing from this source when the phone asks.", "Then enter the main PC's address and pairing code from \"Settings → Network settings\" in the program."], verify: { title: "Verify the app", note: "The app is signed with Matein Software's key. Signing certificate SHA-256:", value: "06593bd55d96bc50b81b260cacea884df65054f7d2d6c2a905e83b6539711cbd" } }],
      app: { title: "The department in your pocket.", lead: "An Android app that connects to the main PC over the hospital Wi-Fi; each staff member sees only what their permissions allow.", img: "img/maternity/android.jpg", size: [1600, 807], cap: "Phone app: today board, patient file, follow-up visit alert, critical result (right to left)", alt: "Four phone screens of the Matein Maternity app with fictitious data: the today board, a patient file, a follow-up visit alert and a critical lab result",
        items: [["Reception", "Book an appointment (prevents double-booking a doctor), change today's appointment status, WhatsApp reminder."], ["Antenatal", "Record a follow-up visit, with an immediate alert for risk flags that assist the doctor and are not a diagnosis."], ["Labour ward", "Partograph readings, with an alert when the fetal heart rate is outside 110–160."], ["Laboratory", "Enter results with an immediate critical-value alert, and approve them with a confirmation naming the approver."], ["Nursing and vaccinations", "Bedside vital signs. Record a child's vaccine, overdue first."], ["Today board", "Today's appointments, active labours, occupied beds, high-risk pregnancies, critical results, overdue vaccines."]],
        security: "Permissions are checked on the main PC for every save, every save is logged with the user's name, the password is never stored on the phone, and the connection is encrypted with the pairing code. Data stays on the hospital's computers.", needs: "It needs the Windows program running as the main PC on the same hospital network; the app does not work on its own." },
      whatsnew: {"title": "New in 0.5.6.", "nav": "New", "items": [{"v": "New in 0.5.6.", "icon": "lock", "title": "Better account protection.", "text": "The program asks the administrator to choose their own password at first sign-in.", "note": "Install it over the previous version; the data and activation stay. Update the main PC and the secondary PCs together."}, {"v": "New in 0.5.5.", "icon": "key", "title": "Activation with a licence key.", "text": "Request the key through a ready WhatsApp message from the activation window. The program shows a notice before a subscription ends.", "note": "Install it over the previous version and the data stays; older versions are trial-only."}, {"img": "img/maternity/50k-patients.jpg", "v": "New in 0.5.4.", "title": "A network that handles dozens of devices at once.", "text": "In a simulation on the development PC, 60 PCs and 10 phones worked at the same time on a fictitious database of 50,000 patient files, with no connection errors.", "note": "Update the main PC and the secondary PCs together.", "alt": "The patient records list on a fictitious database of 50,000 files"}, {"v": "New in 0.5.3.", "img": "img/maternity/messages.jpg", "title": "Private messages between hospital staff, inside the program.", "text": "One-to-one chats, an unread count in the menu, a \"new message\" alert that opens the chat, a \"seen\" mark, and the current patient can be attached so her file opens from the message in one click (for users with permission). Works on every PC on the hospital network; only the two people in a chat can read it, not even the administrator; stored on the main PC and included in backups.", "note": "In the Windows program, over the hospital network only; not in the phone app.", "alt": "The internal messages screen: a chat about a patient with her file attached, and a \"seen\" mark"}, {"v": "New in 0.5.3.", "img": "img/maternity/dashboard.jpg", "title": "A new glass look, and the hospital's logo.", "text": "A modern glass look in the program's colours, clear icons, and smooth page transitions (can be turned off; the classic look remains). Each PC can choose its own wallpaper. The hospital's logo appears at the top of the menu and on invoices, reports, prescriptions and every PDF.", "alt": "The dashboard in the new glass look"}, {"v": "New in 0.5.3.", "img": "img/maternity/speed.jpg", "title": "Fast however large the data gets.", "text": "Tested on a fictitious database of 50,000 patient files and 750,000 records (pregnancies, visits, appointments, charges, payments). Times measured on the development PC: patient records 0.2 s, search across all files 0.2 s, debts and accounts 0.5 s, new appointment form 0.6 s, and starting the program with the dashboard 1.3 s.", "note": "Times vary by PC.", "alt": "Bar chart of the times measured with 50,000 patients on the development PC"}]},
      screen: "img/maternity/dashboard.jpg",
      shots: { title: "The real program.", note: "Real screenshots with made-up data.", items: [
        { img: ["img/maternity/dashboard.jpg"], size: [[1600, 900]], wide: true, cap: "Dashboard", alt: ["Matein Maternity dashboard with today's appointments, expected deliveries and cases that need follow-up"] },
        { img: ["img/maternity/anc-risks.jpg"], size: [[1600, 900]], cap: "Pregnancy file with risk flags", alt: ["A pregnancy file showing gestational age, due date and risk flags such as high blood pressure"] },
        { img: ["img/maternity/growth-chart.jpg"], size: [[1600, 900]], cap: "Fetal growth chart", alt: ["Estimated fetal weight plotted against Hadlock centiles"] },
        { img: ["img/maternity/lab-results.jpg"], size: [[1600, 900]], cap: "Lab results with a critical value", alt: ["The laboratory list of requests and results, with a critical value marked in red"] },
        { img: ["img/maternity/partograph.jpg"], size: [[1600, 900]], cap: "Labour ward and partograph", alt: ["The labour ward with active labours and a WHO partograph chart"] },
        { img: ["img/maternity/beds.jpg"], size: [[1600, 900]], cap: "Bed map", alt: ["Bed map of the delivery, postnatal, gynaecology and NICU rooms"] },
        { img: ["img/maternity/account.jpg"], size: [[1600, 900]], cap: "Patient account and insurance share", alt: ["A patient account with services, the insurance share, payments and the balance"] },
        { img: ["img/maternity/messages.jpg"], size: [[1600, 900]], cap: "Internal messages: a message about a patient, and \"seen\"", alt: ["The internal messages screen: a chat about a patient with her file attached, and a \"seen\" mark"] },
        { img: ["img/maternity/50k-patients.jpg"], size: [[1600, 900]], cap: "Patient records on a 50,000-file database", alt: ["The patient records list on a fictitious database of 50,000 files"] },
        { img: ["img/maternity/speed.jpg"], size: [[1600, 900]], cap: "Measured times with 50,000 patients (from the video)", alt: ["Bar chart of the times measured with 50,000 patients on the development PC"] }] },
      highlights: [
        { img: "img/maternity/dashboard.jpg", title: "Works offline.", text: "Patient data stays on the hospital's own computers, and several PCs work together over the hospital's local network. Internet is needed only for optional features: WhatsApp reminders and Google Drive backup." },
        { img: "img/maternity/anc-risks.jpg", title: "Every pregnancy, followed up.", text: "Gestational age and due date from the last period, follow-up visits, and automatic risk flags such as high blood pressure or suspected pre-eclampsia. The flags assist the doctor and are not a diagnosis." },
        { img: "img/maternity/partograph.jpg", title: "The labour ward on one screen.", text: "Active labours, the WHO partograph with an alert-line warning, CTG, the delivery record, and a separate file for every newborn with its own MRN and Apgar." },
        { img: "img/maternity/lab-results.jpg", title: "A laboratory that warns.", text: "Critical results show in red with a prompt to notify the doctor, and a result is approved before it reaches the pregnancy file." }
      ],
      features: [
        { icon: "user", title: "Patient records", text: "Automatic MRN, husband, blood group, insurance." },
        { icon: "cal", title: "Appointments & waiting list", text: "Booked, arrived, with doctor, done; prevents double-booking a doctor; ready WhatsApp reminder." },
        { icon: "clock", title: "Antenatal care", text: "Gestational age and due date from LMP, follow-up visits, automatic risk flags (e.g. high blood pressure, suspected pre-eclampsia) that assist the doctor and are not a diagnosis, fetal growth chart against centiles (Hadlock), pregnancy card PDF." },
        { icon: "scan", title: "Ultrasound", text: "Biometry with automatic calculations (estimated fetal weight, age from CRL), images, report." },
        { icon: "flask", title: "Laboratory", text: "Ready test panels, urgent priority, sample collection with barcode label, critical results in red with a prompt to notify the doctor, approval before results reach the pregnancy file, PDF report." },
        { icon: "search", title: "Assisted reproduction (IVF / ICSI)", text: "Cycles, stimulation and follicle monitoring, embryos, frozen-embryo storage, semen analysis." },
        { icon: "list", title: "Admissions & beds", text: "Bed map for delivery, postnatal, gynaecology and NICU; stay days are added to the account." },
        { icon: "path", title: "Labour ward & newborns", text: "Active labours, WHO partograph with alert-line warning, CTG, delivery record, and a separate file for every newborn with its own MRN and Apgar." },
        { icon: "ruler", title: "Theatre", text: "Operation schedule, caesarean sections, WHO surgical safety checklist." },
        { icon: "doc", title: "Nursing & postnatal", text: "Vital signs, medications, notes." },
        { icon: "bell", title: "Vaccinations", text: "Editable schedule, overdue first, WhatsApp reminder to the mother." },
        { icon: "box", title: "Pharmacy & stores", text: "Batches and expiry dates, first-expiry-first-out dispensing, alerts at minimum stock and before expiry." },
        { icon: "bank", title: "Finance", text: "Patient account, automatic insurance share, tax invoices, debts and cheques, cash box and expenses, price list." },
        { icon: "mail", title: "Insurance", text: "Companies, claims, pre-approvals, insurer payments." },
        { icon: "chart", title: "Reports & statistics", text: "Deliveries, newborns, occupancy, operations, IVF, revenue; PDF and CSV." },
        { icon: "user", title: "Payroll & HR", text: "Monthly payroll and a payslip for every employee." },
        { icon: "lock", title: "Users, permissions & audit log", text: "Each user sees only their own sections; every change is logged with who made it." }
      ],
      faq: [["Does it need the internet?", "No. Patient data stays on the hospital's own computers. Internet is needed only for optional features: WhatsApp reminders, Google Drive backup and downloading updates."],
            ["Can several computers work together?", "Yes. A main PC and secondary PCs on the hospital network, paired with a code."],
            ["How is the data backed up?", "Local backup, and optionally Google Drive using the hospital's own account. Contact us to set up the Google Drive link."],
            ["Are the risk flags a diagnosis?", "No. The risk flags assist the doctor and are not a diagnosis."],
            ["Does the phone app work on its own?", "No. It needs the Windows program running as the main PC on the same hospital network, and connects to it over the hospital Wi-Fi."]]
    },
    {
      id: "market",
      navy: ["highlights", "licence"],
      help: "install",
      titleTag: "Supermarket and point-of-sale software",
      logo: "img/logos/market.png",
      abbr: "Mk",
      name: "Matein Market",
      category: "Retail",
      color: "#0f766e",
      neon: "#2dd4bf",
      kind: "stock",
      isNew: true,
      tagline: "Supermarket management and point of sale for Windows.",
      headline: "Your whole market, from one till.",
      description: "Sell by barcode or by amount, keep stock and debts in order, and see the day's profit. It works on the shop's own computer, without the internet.",
      version: "1.4.0",
      released: "2026-12-27",
      requirements: [["Installation", "Administrator rights"], ["Display", "1366 × 768 or larger"], ["Internet", "Not needed for daily work; only to download the program, request a licence key or recover a password with Google"], ["Accessories", "Optional: USB barcode scanner, 80 or 58 mm thermal printer"]],
      dlSub: "Free 30-day trial. Contact us for a licence.",
      trialA: "Yes. The full program is free for 30 days from the first launch. After that it needs a licence key.",
      notes: ["Password recovery for the manager: press \"Forgot password?\" on the login screen, then use a Google account or a code from us.", "With Google: the email must have been saved in Settings before the password was forgotten, and it needs the internet.", "With a code from us: no setup needed, but it is not instant. We first confirm who owns the shop. The code works once, on that computer only."],
      notesPrev: { v: "1.2.0", notes: ["First release on the website.", "Return all or part of a sale.", "Automatic daily backup."] },
      start: { title: "Start in three steps.", steps: [["down", "Install", "Download the program and run the installer. The free trial starts on first launch."], ["lock", "Secure it", "Sign in and change the manager's password at once. The first sign-in details are in the questions below."], ["key", "Activate", "Send the device code from the activation window on WhatsApp, and enter the key you receive."]] },
      licence: { title: "One licence per computer.", cards: [["For a period", "One month, one year or two years."], ["Permanent", "A licence with no end date."]], note: "Contact us on WhatsApp for the price and your key." },
      platforms: [{ os: "Windows", file: "downloads/MateinMarket-Setup-1.4.0.exe", size: "38.3 MB", req: "Windows 10 or 11, 64-bit", sha256: "7336206cc9721a242fe365e4bac012cb0fbd9050d5836ca21d8c31a7803e83d5", shaNote: "The installer is not code-signed, so Windows SmartScreen may warn: \"More info\" then \"Run anyway\". Download it only from this page; you can compare its SHA-256 fingerprint:" }],
      reel: { src: "video/mateinmarket-reel-ar.mp4", poster: "video/mateinmarket-reel-poster-ar.jpg", title: "See Matein Market in 36 seconds", note: "From scanning a barcode to the day's profit. Real program screens with fictional data. The video is in Arabic, with music and no voice-over." },
      screen: "img/market/pos.jpg",
      shots: { title: "The real program.", note: "Real screenshots with made-up data.", items: [{ img: ["img/market/pos.jpg"], size: [[1600, 900]], wide: true, cap: "Checkout", alt: ["Checkout"] }, { img: ["img/market/dashboard.jpg"], size: [[1600, 900]], cap: "Sales dashboard", alt: ["Sales dashboard"] }, { img: ["img/market/inventory.jpg"], size: [[1600, 900]], cap: "Inventory with a low-stock item", alt: ["Inventory with a low-stock item"] }, { img: ["img/market/reports.jpg"], size: [[1600, 900]], cap: "Reports and sales invoices", alt: ["Reports and sales invoices"] }, { img: ["img/market/settings.jpg"], size: [[1600, 900]], cap: "Settings, backup and password recovery", alt: ["Settings, backup and password recovery"] }, { img: ["img/market/new-password.jpg"], size: [[810, 596]], cap: "A new password after the Google check", alt: ["A new password after the Google check"] }, { img: ["img/market/recovery-code.jpg"], size: [[620, 508]], cap: "Requesting a recovery code from us", alt: ["Requesting a recovery code from us"] }, { img: ["img/market/receipt.jpg"], size: [[1050, 960]], cap: "A sales receipt", alt: ["A sales receipt"] }, { img: ["img/market/statement.jpg"], size: [[1290, 750]], cap: "A customer's statement", alt: ["A customer's statement"] }] },
      highlights: [{ img: "img/market/pos.jpg", title: "Checkout that keeps up with the queue.", text: "Scan with a USB barcode scanner, search by name or tap an everyday item. Take cash, card or credit, with a discount by value or percentage." }, { img: "img/market/inventory.jpg", title: "Know what is running out.", text: "Quantities, categories and a reorder level for each item. Items running low stand out in the list." }, { img: "img/market/customers.jpg", title: "Customer debts, written down.", text: "Credit sales go to the customer's account, with payments and a statement for each customer." }, { img: "img/market/return.jpg", title: "Returns, all or part of a sale.", text: "Choose the items to return. Stock is put back and the customer's debt is adjusted." }, { img: "img/market/dashboard.jpg", title: "The day's sales and profit at a glance.", text: "Today's sales, profit and invoices, what customers owe, and the items to reorder, on one screen." }],
      features: [{ icon: "cart", title: "Fast checkout", text: "Barcode scanner, name search, shortcuts for everyday items and keyboard shortcuts." }, { icon: "scan", title: "Items without barcodes", text: "Sell spices, bread or sweets by amount, with the quantity worked out for you, or add an unlisted item." }, { icon: "doc", title: "Receipts and invoices", text: "80 or 58 mm thermal receipts, A4 printing and PDF." }, { icon: "bank", title: "Tax and discounts", text: "An adjustable tax rate, added on top of the item prices." }, { icon: "box", title: "Inventory", text: "Low-stock alerts, and no selling more than you have." }, { icon: "truck", title: "Suppliers and purchases", text: "Purchase invoices add to stock and record what you owe each supplier." }, { icon: "chart", title: "Reports", text: "Daily and monthly sales and profit, top products, and Excel export." }, { icon: "user", title: "Manager and cashier", text: "Cashiers sell and see quantities, not purchase prices." }, { icon: "key", title: "Manager password recovery", text: "With a Google account saved beforehand, or a one-time code from us after we confirm who owns the shop." }, { icon: "lock", title: "Encrypted data", text: "The database and its backups are encrypted." }, { icon: "cloud", title: "Daily backup", text: "An automatic backup every day, with an optional second folder on a USB drive or cloud folder." }],
      faq: [["Does it need the internet?", "No. Selling, inventory and reports work without it. You need it only to download the program, to request a licence key on WhatsApp, and for password recovery with Google."], ["What language is the program in?", "The interface is in Arabic, right to left."], ["How do I sign in the first time?", "User name admin, password admin123. Change the password at once on the Users screen."], ["What if the manager forgets the password?", "Press \"Forgot password?\" on the login screen. You can use the Google account you saved in Settings beforehand, or ask us for a code on WhatsApp. We confirm who owns the shop before replying, so the code is not instant. A manager changes a cashier's password on the Users screen."], ["Can several computers share the same data?", "No. Each computer works on its own, with its own data and licence."], ["Does it connect to a card terminal?", "No. You take the payment on your own terminal, and the program records that it was paid by card."], ["Do prices include tax?", "No. The prices you enter are before tax, and the program adds the tax at the rate you set."]]
    }
  ]
};
window.MATEIN.products = window.MATEIN.products.filter(p => !p.hidden);
