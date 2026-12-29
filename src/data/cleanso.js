/** Cleanso explainer content. Prices and go-live times match kksarang.github.io/laundry. */
export const ORDER_ID = 'CL-2048';

export const journey = [
    { title: 'Customer books', customer: 'Picks services and a pickup slot in the app.', store: 'The order appears on the board at once.', rider: 'Waits for a job.' },
    { title: 'Rider collects', customer: 'Sees the rider on the way.', store: 'Assigns the nearest free rider.', rider: 'Gets the address, scans the bag and confirms pickup.' },
    { title: 'Store tags', customer: 'Gets the final item count and bill.', store: 'Counts, tags and photographs every piece.', rider: 'Hands over the bag with a QR scan.' },
    { title: 'Wash and iron', customer: 'Follows progress without calling.', store: 'Moves the order through wash, dry and iron.', rider: 'Works on other jobs.' },
    { title: 'Out for delivery', customer: 'Tracks the rider and pays online.', store: 'Checks the bag against the tags.', rider: 'Follows the route to the door.' },
    { title: 'Delivered', customer: 'Rates the order and can repeat it in one tap.', store: 'Revenue and staff reports update.', rider: 'Confirms delivery and closes the job.' },
];

export const comparison = [
    ['Restaurant', 'Laundry store or branch'],
    ['Food menu', 'Wash, dry clean, iron and per-kilo price list'],
    ['Kitchen screen', 'Wash floor board with a status for every order'],
    ['One trip to the customer', 'Two trips: pickup, then delivery'],
    ['Meal photo', 'Garment tags and photos, so nothing gets mixed up'],
    ['Track your order', 'Track pickup, washing, ironing and delivery'],
    ['Marketplace brand', 'Your own brand, your own customers'],
];

export const modules = [
    {
        id: 'customer',
        name: 'Customer app',
        price: '₹20,000 a year',
        text: 'Your brand on your customer’s phone, for iOS and Android.',
        features: ['Book pickup in a few taps', 'Choose a time slot and address', 'Services with clear prices', 'Live order tracking', 'Online payment and invoices', 'Offers, ratings and one-tap reorder'],
        step: 0,
    },
    {
        id: 'rider',
        name: 'Rider app',
        price: '₹10,000 a year',
        text: 'Pickups and deliveries in one list, so riders never have to phone the store.',
        features: ['Pickup and delivery jobs', 'Address and navigation', 'QR handover at the store', 'Live status updates', 'New job notifications', 'Delivery confirmation'],
        step: 4,
    },
    {
        id: 'store',
        name: 'CMS and POS',
        price: '₹5,000 a year',
        text: 'The control room for the counter, the wash floor and the owner.',
        features: ['Order board for every stage', 'Walk-in billing at the counter', 'Garment tags and item counts', 'Detergent and supply stock', 'Staff accounts and roles', 'Sales and branch reports'],
        step: 3,
    },
];

export const audiences = [
    ['One store', 'Take app bookings and walk-ins on the same board.'],
    ['Several branches', 'Compare stores and move work between them.'],
    ['Franchise', 'Shared brand and prices, separate accounts for each owner.'],
    ['Hotels and offices', 'Bulk pickups, regular schedules and monthly invoices.'],
];

export const rollout = [
    ['Choose your apps', 'Start with the console or take the full bundle.'],
    ['Add your brand', 'Logo, colours, services, prices and pickup areas.'],
    ['Train and test', 'Staff and riders run sample orders with us.'],
    ['Open bookings', 'Go live, usually one to three weeks after setup starts.'],
];

export const faqs = [
    ['What is Cleanso?', 'Cleanso is laundry management software made by Enitexa.Ai. It connects a customer app, a rider app and a store console, so pickup, washing, billing and delivery share one order.'],
    ['Is it like Swiggy or Zomato for laundry?', 'The booking and tracking feel the same, but it is not a marketplace. The app carries your brand, and the customers belong to you.'],
    ['Can I use only the counter billing?', 'Yes. The CMS and POS can run alone. Add the customer and rider apps when you start home pickup.'],
    ['Does it work for more than one branch?', 'Yes. Branches keep separate orders, staff and stock, and the owner sees all of them together.'],
    ['Is it a one-time purchase?', 'No. Licences are yearly and include updates and support for that year. There is no commission or fee per order.'],
    ['Do you help with the App Store and Play Store?', 'Yes. We prepare the images and text and guide the submission. The store accounts stay in your business name.'],
    ['Can you add something only our laundry does?', 'Usually. Branding, services, prices and roles are part of setup. Bigger additions are scoped and priced separately.'],
    ['What do we need before starting?', 'Your logo, a list of services with prices, your pickup areas, staff names and a payment gateway account if you want online payment.'],
    ['Which countries is it for?', 'We are planning for India, the UAE and the wider GCC, with local currency and tax settings.'],
];

export const problems = [
    ['Orders arrive in WhatsApp chats and get missed', 'Each booking becomes an order with items, address and time slot'],
    ['Customers keep calling to ask where their clothes are', 'They follow every stage in the app and get a message when it changes'],
    ['Riders are managed by phone', 'Jobs reach the rider app in order, with the address and the customer’s details'],
    ['Nobody knows who has the bag', 'A QR scan records each handover between rider and store'],
    ['Prices differ from counter to counter', 'One price list feeds the app and every counter'],
    ['The owner sees the numbers at month end', 'Sales, late orders and stock are on the dashboard all day'],
];

/** [screen id in AppScreens, title, what it does] */
export const customerScreens = [
    ['services', 'Choose a service', 'Every service with its price, by kilo or by piece.'],
    ['slot', 'Pick a time', 'Only the slots your riders can cover are open.'],
    ['pay', 'Pay', 'The bill lists each item. UPI, card or cash.'],
    ['alerts', 'Get updates', 'A message at each step, so nobody has to call.'],
    ['orders', 'Order again', 'Repeat last week’s wash without filling in anything.'],
    ['offers', 'Use an offer', 'Your own coupons and plans, set from the console.'],
    ['rate', 'Rate the order', 'Feedback goes to the store, not to a public marketplace.'],
    ['profile', 'Save preferences', 'Addresses, favourite services and washing notes.'],
];
export const riderScreens = [
    ['jobs', 'See today’s jobs', 'Pickups and deliveries in the order to do them.'],
    ['route', 'Reach the customer', 'Map, address notes and a call button.'],
    ['scan', 'Scan the bag', 'The bag and the order are linked from this moment.'],
    ['handover', 'Hand over', 'The store scans each bag in, and both sides have a record.'],
    ['drop', 'Deliver', 'Check the bag, collect any balance and close the job.'],
    ['history', 'Look back', 'Completed jobs for each day and week.'],
];

export const messages = [
    ['Booked', 'Order confirmed with pickup time', 'New order on the board', 'Pickup offered'],
    ['Picked up', 'Rider has your bag', 'Bag on its way in', 'Scan saved'],
    ['Tagged', 'Item count and final bill', 'Tags printed, order in queue', 'Handover closed'],
    ['Washing', 'Washing has started, with ready time', 'Due time is tracked', 'No action'],
    ['On the way', 'Live tracking and payment link', 'Leaves the ready shelf', 'Delivery job starts'],
    ['Delivered', 'Receipt and rating request', 'Sale added to reports', 'Job closed'],
];

/** Typical starting permissions; each store can change them. */
export const roles = {
    names: ['Owner', 'Manager', 'Counter', 'Wash floor', 'Rider'],
    rows: [
        ['See all branches', [1, 0, 0, 0, 0]],
        ['Change prices and offers', [1, 1, 0, 0, 0]],
        ['Add staff', [1, 1, 0, 0, 0]],
        ['View sales reports', [1, 1, 0, 0, 0]],
        ['Create bills', [1, 1, 1, 0, 0]],
        ['Tag and move orders', [1, 1, 1, 1, 0]],
        ['Scan pickups and deliveries', [1, 1, 1, 0, 1]],
    ],
};

export const alternatives = [
    ['WhatsApp and Excel', 'Free to start, but messages get lost and nothing adds up at month end.', 'Bookings, status, receipts and reports are linked.'],
    ['A retail billing program', 'Handles the bill, but not slots, tags, wash stages or riders.', 'Built around how laundry moves.'],
    ['A marketplace app', 'Brings orders, but the customer belongs to the marketplace.', 'Your name, your prices, your customer list.'],
    ['Building your own', 'Full control, with a long and costly first version.', 'Ready base with your branding, and custom work where you need it.'],
];

/** Same groups as the plan comparison on the Cleanso website. Columns: CMS and POS, rider, customer, bundle. */
export const planMatrix = [
    ['Customers', [['Branded booking app', 0, 0, 1, 1], ['Services, slots and addresses', 0, 0, 1, 1], ['Order tracking', 0, 0, 1, 1], ['Offers and favourites', 0, 0, 1, 1], ['Repeat booking', 0, 0, 1, 1]]],
    ['Riders', [['Rider app', 0, 1, 0, 1], ['Pickup and delivery jobs', 0, 1, 0, 1], ['QR handover', 0, 1, 0, 1], ['Job notifications', 0, 1, 0, 1]]],
    ['Store', [['Dashboard and order board', 1, 0, 0, 1], ['Counter billing and receipts', 1, 0, 0, 1], ['Services and prices', 1, 0, 0, 1], ['Stock', 1, 0, 0, 1], ['Staff accounts and roles', 1, 0, 0, 1], ['Reports', 1, 0, 0, 1]]],
    ['Included with every plan', [['Your logo and colours', 1, 1, 1, 1], ['More than one store', 1, 1, 1, 1], ['No fee per order', 1, 1, 1, 1], ['Updates and support for a year', 1, 1, 1, 1], ['Guided setup', 1, 1, 1, 1]]],
    ['Connection', [['Customer, rider and store fully linked', 0, 0, 0, 1]]],
];

export const siteShots = [
    ['/assets/work/gallery/cleansosite-1.webp', 'Products'],
    ['/assets/work/gallery/cleansosite-2.webp', 'Pricing'],
    ['/assets/work/gallery/cleansosite-3.webp', 'For franchises'],
    ['/assets/work/gallery/cleansosite-4.webp', 'Customer app plan'],
];
