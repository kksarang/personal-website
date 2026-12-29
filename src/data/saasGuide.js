/** Content for the SaaS development service page. Written for owners who have never built software. */

/** Sample companies for the "one product, many customers" demo. */
export const tenants = [
    { id: 'laundry', name: 'Fresh Fold Laundry', color: '#0f6f67', soft: '#e3f2f0', noun: 'Orders', stats: [['Orders today', '42'], ['Ready', '14'], ['Sales', '₹18,460']], rows: [['Anu Thomas', 'Wash and fold', 'Washing'], ['Hotel Bay', 'Bed linen', 'Ready'], ['Joseph K', 'Dry clean', 'Picked up']] },
    { id: 'clinic', name: 'City Dental Clinic', color: '#2457b8', soft: '#e6eefb', noun: 'Appointments', stats: [['Visits today', '18'], ['Waiting', '3'], ['Sales', '₹24,900']], rows: [['Meera S', 'Cleaning', '10:30'], ['Arun P', 'Root canal', '11:15'], ['Fathima R', 'Check-up', '12:00']] },
    { id: 'gym', name: 'Iron House Gym', color: '#9a2f4b', soft: '#fae9ee', noun: 'Members', stats: [['Check-ins', '96'], ['Renewals due', '7'], ['Sales', '₹31,200']], rows: [['Nikhil V', 'Yearly plan', 'Active'], ['Sneha M', 'Monthly plan', 'Due'], ['Varun L', 'Trial', '3 days left']] },
];

export const saasVsOwned = [
    ['How you pay', 'Once, plus a fee for each upgrade', 'Monthly or yearly, while you use it'],
    ['Where it runs', 'On a computer in the office', 'In the cloud, opened from any browser or phone'],
    ['Updates', 'Someone installs them on every computer', 'Everyone gets them at the same time'],
    ['Backups', 'Your own responsibility', 'Handled centrally, on a schedule'],
    ['Adding a branch', 'New licence and another installation', 'Add an account and sign in'],
    ['For the seller', 'Income stops after the sale', 'Income repeats while customers stay'],
];

export const goodFit = [
    'Many businesses have the same problem you want to solve',
    'They would use the product every day or every week',
    'They already pay for it in time, staff or another tool',
    'Most customers can use the same version with small settings changes',
];
export const poorFit = [
    'Only your own company will use it. Custom software costs less to run',
    'Every customer needs a completely different product',
    'People need it once a year. A one-time fee suits them better',
];

/** [question, why it matters, answer for our worked example] */
export const planSteps = [
    ['Who pays?', 'The person who pays is not always the person who uses it. Both need a reason to say yes.', 'The clinic owner pays. The receptionist uses it all day.'],
    ['What hurts today?', 'We write the problem in the customer’s words before we talk about features.', '“Patients forget, and we lose three slots every day.”'],
    ['What is the one main task?', 'The first version has to do one job better than the notebook or Excel sheet.', 'Book an appointment and remind the patient.'],
    ['What will they pay for?', 'Plans follow what grows with the customer: people, branches or usage.', 'A monthly price for each doctor, with a 14-day trial.'],
    ['How will we know it works?', 'We pick one number to watch after launch.', 'Missed appointments per week.'],
];
export const firstVersion = ['Sign-up and clinic profile', 'Calendar and booking', 'WhatsApp or SMS reminder', 'Staff sign-in with roles', 'One paid plan and invoices', 'Admin panel for your team'];
export const laterVersion = ['Patient mobile app', 'Prescription and lab records', 'Several branches', 'Reports by doctor', 'Connections to other software', 'AI suggestions'];

/** Layers of a SaaS product, top to bottom. */
export const layers = [
    { id: 'screens', name: 'Screens', parts: ['Web app', 'iOS and Android apps', 'Admin panel'], like: 'The tables and the menu', text: 'What people see and touch. Customers get a web app or mobile app. Your own team gets an admin panel to manage accounts, plans and support.', tools: 'React, Next.js, Angular, Flutter' },
    { id: 'door', name: 'Sign-in and API', parts: ['Accounts', 'Roles', 'Request checks'], like: 'The host at the door', text: 'Every request passes here first. It checks who you are, which company you belong to and what you are allowed to do. Mobile and web use the same entrance, so rules never differ.', tools: 'REST APIs, JWT, OAuth, Firebase Auth' },
    { id: 'features', name: 'Business features', parts: ['Bookings', 'Billing', 'Reports'], like: 'The kitchen', text: 'The rules of your product live here: how a booking is made, what a plan includes, when an invoice is due. We keep each feature in its own module so one can change without breaking the others.', tools: 'Django, Node.js, Express' },
    { id: 'jobs', name: 'Background work', parts: ['Reminders', 'Emails', 'Scheduled reports'], like: 'The staff preparing for tomorrow', text: 'Slow or timed work runs separately, so the screen never freezes. If a message fails, it is tried again.', tools: 'Queues, Redis, scheduled jobs' },
    { id: 'data', name: 'Data', parts: ['Database', 'Files', 'Backups'], like: 'The store room, with a locked shelf for each customer', text: 'Every record carries the ID of the company that owns it, and every query is limited to that ID. Backups run on a schedule, and we test restoring them.', tools: 'PostgreSQL, MySQL, cloud storage' },
    { id: 'cloud', name: 'Cloud and monitoring', parts: ['Hosting', 'Releases', 'Alerts'], like: 'The building, power and alarm', text: 'Servers, domain, security certificates and release pipeline. Monitoring tells us about an error before a customer has to call.', tools: 'AWS, Google Cloud, Docker, CI/CD' },
];

export const requestTrace = [
    ['The receptionist taps “Book”', 'The screen sends the patient, doctor and time.'],
    ['The API checks the sign-in', 'It finds the user, the clinic and the role.'],
    ['The booking rules run', 'Is the slot free? Does the plan allow it?'],
    ['The booking is saved', 'It is stored with this clinic’s ID, so no other clinic can see it.'],
    ['A reminder is queued', 'The patient gets a message later, without slowing the screen.'],
    ['Everyone sees the change', 'The doctor’s calendar updates on every device.'],
];

export const tenancy = [
    ['Shared database', 'All companies in one database, separated by company ID', 'Lowest', 'Most new SaaS products'],
    ['Separate schema', 'One database, with a private section for each company', 'Medium', 'Customers who need custom fields or easy exports'],
    ['Separate database', 'Each company has its own database', 'Highest', 'Banks, hospitals and large contracts'],
];

/**
 * Wireframes for the design section. Shapes are [x, y, width, height, tone] on a 160 x 100 canvas.
 * Tones: l line, s soft block, a accent, i ink.
 */
export const wireframes = [
    { name: 'Sign-up', text: 'Few fields, no card needed for the trial.', shapes: [[52, 14, 56, 72, 's'], [60, 22, 30, 5, 'i'], [60, 34, 40, 8, 'l'], [60, 46, 40, 8, 'l'], [60, 62, 40, 10, 'a']] },
    { name: 'First-time setup', text: 'Three small steps that end in a real result.', shapes: [[14, 14, 40, 5, 'a'], [60, 14, 40, 5, 'l'], [106, 14, 40, 5, 'l'], [14, 30, 60, 6, 'i'], [14, 42, 132, 12, 's'], [14, 58, 132, 12, 's'], [108, 78, 38, 10, 'a']] },
    { name: 'Dashboard', text: 'The two or three numbers that need action today.', shapes: [[0, 0, 30, 100, 'i'], [40, 12, 34, 22, 's'], [78, 12, 34, 22, 's'], [116, 12, 34, 22, 's'], [44, 76, 12, 12, 'a'], [62, 66, 12, 22, 'a'], [80, 58, 12, 30, 'a'], [98, 70, 12, 18, 'a'], [116, 50, 12, 38, 'a'], [134, 44, 12, 44, 'a']] },
    { name: 'Main task', text: 'The screen used all day, tuned for speed.', shapes: [[0, 0, 30, 100, 'i'], [40, 12, 110, 10, 'l'], [40, 28, 24, 60, 's'], [69, 28, 24, 60, 's'], [98, 28, 24, 60, 's'], [127, 28, 23, 60, 's'], [43, 34, 18, 12, 'a'], [72, 50, 18, 12, 'a'], [101, 40, 18, 18, 'a']] },
    { name: 'Team and roles', text: 'Invite staff and choose what each can do.', shapes: [[14, 12, 50, 6, 'i'], [112, 10, 34, 10, 'a'], [14, 30, 10, 10, 'l'], [30, 32, 50, 5, 's'], [116, 31, 30, 8, 'l'], [14, 48, 10, 10, 'l'], [30, 50, 42, 5, 's'], [116, 49, 30, 8, 'l'], [14, 66, 10, 10, 'l'], [30, 68, 56, 5, 's'], [116, 67, 30, 8, 'l']] },
    { name: 'Plans and billing', text: 'Clear plan, next payment and past invoices.', shapes: [[14, 14, 40, 50, 's'], [60, 10, 40, 58, 'a'], [106, 14, 40, 50, 's'], [20, 22, 24, 5, 'i'], [112, 22, 24, 5, 'i'], [14, 76, 132, 5, 'l'], [14, 86, 132, 5, 'l']] },
    { name: 'Phone version', text: 'The same task, one hand, on a small screen.', shapes: [[56, 4, 48, 92, 'i'], [59, 8, 42, 84, 's'], [63, 14, 26, 5, 'i'], [63, 26, 34, 14, 'l'], [63, 44, 34, 14, 'l'], [63, 78, 34, 9, 'a']] },
    { name: 'Your admin panel', text: 'Every customer account, plan and support request.', shapes: [[0, 0, 160, 12, 'i'], [10, 22, 44, 8, 'l'], [10, 38, 140, 9, 's'], [10, 51, 140, 9, 's'], [10, 64, 140, 9, 's'], [10, 77, 140, 9, 's'], [128, 40, 18, 5, 'a'], [128, 53, 18, 5, 'a'], [128, 79, 18, 5, 'a']] },
];

export const pricingModels = [
    ['Per user', 'Price multiplies by the number of staff', 'Team tools and CRM', 'Customers may share one sign-in to save money'],
    ['Per branch', 'One price for each shop or location', 'Laundry, bakery, clinic, gym', 'Large and small branches pay the same'],
    ['Plans', 'Starter, Pro and Business, with different limits', 'Most products', 'Too many plans make people hesitate'],
    ['By usage', 'Pay for each message, order or report', 'Messaging, AI and payment products', 'The bill is harder to predict'],
];

export const safeguards = [
    ['Separate customer data', 'Every query is limited to one company, and we test that one account cannot open another’s records.'],
    ['Roles', 'Staff see only what their job needs.'],
    ['Encrypted connections', 'All traffic uses HTTPS, and passwords are stored as hashes, never as text.'],
    ['Payment details', 'Card data stays with the payment gateway, such as Razorpay or Stripe.'],
    ['Backups', 'Scheduled copies, with a restore test before launch.'],
    ['Activity log', 'A record of who changed what, and when.'],
];

export const buildStages = [
    ['Scope', 'We answer the five questions, list the first features and write a costed plan.', 'Feature list, plan and price'],
    ['Design', 'You click through a prototype of the main flow. Changes are cheap at this point.', 'Clickable Figma prototype'],
    ['Foundation', 'Accounts, roles, company separation, database and hosting come first.', 'Working sign-in on a test address'],
    ['Features', 'We build the main task, then the rest, with a demo every week.', 'A version you can use each week'],
    ['Billing and admin', 'Plans, trial, payments, invoices and your own control panel.', 'Test payments from start to finish'],
    ['Early users', 'A few real customers use it. We fix what slows them down.', 'Feedback list and fixes'],
    ['Launch and care', 'Public release, monitoring, support and the next features.', 'Live product, source code and documents'],
];

export const costFactors = [
    ['Number of user types', 'Owner, staff, customer and rider each need their own screens.'],
    ['Mobile apps', 'A web app alone costs less than web plus iOS and Android.'],
    ['Connections', 'Payments, WhatsApp, accounting and maps each add work and testing.'],
    ['Data to move', 'Bringing in old records takes time if they are not tidy.'],
    ['Special rules', 'Health, finance and government projects need extra checks.'],
];

export const demos = [
    { title: 'SaaS admin console', text: 'Thirteen screens with sample data: operations, finance, security, budgets and more.', image: '/assets/work/saas.webp', url: 'enitexa.ai/saas/demo', to: '/enitexa.ai/saas/demo', links: [['Operations', 'ops'], ['Finance', 'finance'], ['Security', 'security'], ['Budgets', 'budget'], ['Integrations', 'integrations']] },
    { title: 'Cleanso, laundry SaaS', text: 'A customer app, a rider app and a store console on one system. Click through the console.', image: '/assets/work/cleanso.webp', url: 'enitexa.ai/cleanso', to: '/enitexa.ai/cleanso#store' },
    { title: 'Bakery management', text: 'Sell an item, watch stock fall and see the day’s total.', image: '/assets/work/bakery.webp', url: 'enitexa.ai/products/bakery', to: '/enitexa.ai/products/bakery' },
];

export const glossary = [
    ['SaaS', 'Software as a Service: software you use online and pay for by subscription.'],
    ['Tenant', 'One customer company inside the product, with its own data and users.'],
    ['Multi-tenant', 'One system that serves many companies while keeping their data apart.'],
    ['MVP', 'Minimum viable product: the smallest version that solves the main problem.'],
    ['API', 'The entrance that apps use to talk to the server.'],
    ['MRR', 'Monthly recurring revenue: subscription income expected each month.'],
    ['Churn', 'The share of customers who cancel in a period.'],
    ['Onboarding', 'The first steps that take a new customer to a useful result.'],
    ['White label', 'A product sold under another company’s name and colours.'],
    ['CI/CD', 'Automatic testing and release of new versions.'],
];

export const saasFaqs = [
    ['What is SaaS in simple words?', 'SaaS means software as a service. You open it in a browser or app, pay monthly or yearly, and the company behind it takes care of servers, updates and backups. Gmail, Zoho and Canva are well-known examples.'],
    ['How much does it cost to build a SaaS product?', 'It depends on the number of user types, whether you need mobile apps, and the services it connects to. After scoping you get a fixed feature list with a price, so you can decide before the build starts.'],
    ['How long does SaaS development take?', 'A small first version takes far less time than a full platform. The scope decides it, and you receive a dated plan before any code is written.'],
    ['Can you start from only an idea?', 'Yes. Scoping turns the idea into a feature list, a prototype and a costed plan. You can stop there or continue to the build.'],
    ['Do I need to be technical to own a SaaS company?', 'No. You need to know your customers and their problem. We explain each technical choice in plain language and show progress every week.'],
    ['What is multi-tenant architecture?', 'It means one running system serves many customer companies. Each record is marked with its owner, so companies share the software but never see each other’s data.'],
    ['Which technology is best for SaaS?', 'We often use React or Next.js for the web app, Django or Node.js for the server, PostgreSQL for data and Flutter for mobile. The right mix depends on the product and on who will maintain it.'],
    ['Can the SaaS have iOS and Android apps?', 'Yes. We build one API and connect the web app, customer app and staff app to it, as we do with Cleanso.'],
    ['How do customers pay?', 'Through a gateway such as Razorpay for India or Stripe in supported countries. We set up trials, renewals, failed-payment reminders and invoices.'],
    ['Who owns the code?', 'You do. We hand over the repository, the documentation and access to every account.'],
];
