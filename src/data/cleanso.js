/** Everything the Cleanso website says. Prices and go-live times match kksarang.github.io/laundry. */
export const C = '/enitexa.ai/cleanso';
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
    ['Is it ready to use today?', 'Cleanso is in development. The screens on this site are working samples. We agree what your laundry needs and the date in writing before you pay.'],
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

/** Yearly licence for each part, in rupees. The three together cost less. */
export const parts = [
    { id: 'store', name: 'CMS and POS', year: 5000, text: 'Counter, order board, tags, stock, staff and reports' },
    { id: 'rider', name: 'Rider app', year: 10000, text: 'Pickups, deliveries and QR handover' },
    { id: 'customer', name: 'Customer app', year: 20000, text: 'Booking, tracking and payment under your brand' },
];
export const BUNDLE = 30000;
export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;

/** [name, wash and iron, dry clean, iron only] in rupees; 0 means we do not offer it for that garment. */
export const garments = [
    ['Shirt', 45, 150, 20], ['T-shirt', 40, 120, 15], ['Trousers', 50, 160, 20], ['Kurta', 60, 180, 25],
    ['Saree', 90, 220, 40], ['Dress', 80, 250, 40], ['Suit', 0, 350, 90], ['Jacket', 0, 280, 60],
    ['Bedsheet', 60, 160, 25], ['Blanket', 180, 250, 0], ['Curtain', 80, 120, 40], ['Shoes', 300, 0, 0],
];

/** [id, group, [[name, text, three points]]] */
export const featureGroups = [
    ['counter', 'At the counter', [
        ['Laundry POS', 'Tap the garment, choose the service, take the payment.', ['By piece, by kilo or by panel', 'Express and advance payments', 'Printed, PDF or WhatsApp bill']],
        ['Garment tags', 'One tag for each piece, so a five-piece order has five tags.', ['Order number and piece count', 'Colour, stain and care notes', 'Scan to find the order']],
        ['Prices and services', 'One list for the app and every counter.', ['Standard and express rates', 'Special rates for hotels and offices', 'Offers with a start and an end']],
        ['Customers', 'Know who is at the counter before they speak.', ['Order history and balance', 'Washing preferences', 'Home, office and pickup addresses']],
    ]],
    ['floor', 'On the wash floor', [
        ['Order board', 'Every order in its stage, from booked to delivered.', ['Due time on every order', 'Late orders come to the top', 'Move an order with one tap']],
        ['Quality check', 'Count the pieces and look for stains before packing.', ['Pieces matched with tags', 'Photo of a stain or a tear', 'Send back to wash with a reason']],
        ['Stock', 'Detergent, solvent, tags, hangers and bags.', ['Reorder level for each item', 'Days left at today’s use', 'Purchase and usage record']],
    ]],
    ['road', 'On the road', [
        ['Pickup and delivery', 'Slots that match the riders you have.', ['Areas and time slots', 'Assign a rider or let the nearest take it', 'Failed visits with a reason']],
        ['Rider app', 'The day’s jobs in the order to do them.', ['Map, call and address notes', 'QR handover in both directions', 'Cash collected by each rider']],
        ['Customer app', 'Your brand on your customer’s phone.', ['Book, track and pay', 'Repeat the last order', 'Offers and washing preferences']],
        ['Messages', 'Customers hear about each step without calling.', ['App, SMS and WhatsApp', 'Your own words', 'Payment link with the final bill']],
    ]],
    ['owner', 'For the owner', [
        ['Reports', 'Sales, services, riders and branches.', ['Today, this week or any dates', 'Sales by service and by channel', 'Export for your accountant']],
        ['Expenses', 'What came in, what went out and what is left.', ['Rent, wages, power and supplies', 'By branch', 'Cash in the drawer at closing']],
        ['Branches', 'One owner login for every store.', ['Compare stores side by side', 'Move work to a free branch', 'Shared or separate prices']],
        ['Staff and activity', 'Each person has a login, and each change has a name.', ['Roles you can edit', 'Deleted and edited bills stay visible', 'Reason needed to cancel']],
    ]],
];
export const featureTotal = featureGroups.reduce((n, [, , list]) => n + list.length, 0);

/** A sample activity list for the owner. */
export const activity = [
    ['9:12 am', 'Meera', 'made bill CL-2051', '₹340'],
    ['9:40 am', 'Meera', 'changed 4 shirts to 3', '₹295'],
    ['10:05 am', 'Divya', 'gave Hotel Bay its special rate', '₹4,180'],
    ['11:20 am', 'Meera', 'cancelled CL-2049. Reason: customer took it back', '₹120'],
    ['1:15 pm', 'Rahul', 'collected cash at the door', '₹612'],
];

export const connections = [
    ['Online payment', 'UPI and cards through a gateway account in your name'],
    ['WhatsApp and SMS', 'Bills and order updates from your own number'],
    ['Maps', 'Pickup areas, addresses and routes'],
    ['Accounts', 'Sales, expenses and tax as a file for your accountant'],
    ['Printers', 'Receipt printers and garment tag printers'],
    ['Scanners', 'QR and barcode, or the camera of a phone'],
];

/** [id, name, one line, how the day runs, what matters] */
export const laundries = [
    ['shop', 'Neighbourhood laundry', 'Walk-ins, regulars and a wash floor behind the counter.', ['Bill by piece or kilo', 'Print a tag for each piece', 'Tell the customer it is ready'], 'CMS and POS'],
    ['dry', 'Dry cleaner', 'Suits, sarees and garments that need care notes.', ['Note stains and fabric at the counter', 'Photo before cleaning', 'Check again before packing'], 'CMS and POS'],
    ['pickup', 'Pickup and delivery laundry', 'No counter needed. Orders come from the app.', ['Customer picks a slot', 'Rider scans the bag', 'Online payment before delivery'], 'Full bundle'],
    ['chain', 'Several branches', 'Many counters, sometimes one wash plant.', ['Collect at any branch', 'Wash where there is room', 'Compare branches every day'], 'Full bundle'],
    ['hotel', 'Hotel laundry', 'Linen by the hundred and guest clothes by the room.', ['Count what is sent and what returns', 'Guest orders by room number', 'One invoice a month'], 'CMS, POS and rider app'],
    ['hospital', 'Hospital and clinic linen', 'High volume with separate handling.', ['Separate bags by department', 'Record each wash batch', 'Count before return'], 'CMS and POS'],
    ['hostel', 'Hostels, gyms and staff housing', 'The same people every week.', ['Monthly plans by kilo or piece', 'Bag number for each person', 'Fixed collection days'], 'CMS, POS and customer app'],
    ['franchise', 'Franchise', 'One brand, many owners.', ['Shared prices and offers', 'Separate accounts for each owner', 'Head office sees the totals'], 'Full bundle'],
];

/** Sample hotel linen: [item, sent, back, rate for a piece] */
export const linen = [['Bedsheets', 60, 60, 25], ['Pillow covers', 120, 118, 10], ['Bath towels', 90, 90, 18], ['Napkins', 200, 196, 6]];

/** What each person gains: [who, gain, points] */
export const gains = [
    ['For you, the owner', 'See the whole laundry from your phone', ['Sales, dues and late orders for every branch', 'Edited and cancelled bills stay visible', 'Know which service earns the most']],
    ['For the counter', 'No more searching for whose shirt it is', ['A tag for every piece', 'Prices fill in by garment and service', 'Balance and washing notes come up by phone number']],
    ['For the wash floor', 'Know what is due first', ['Orders in the order they are due', 'Stain and fabric notes on the tag', 'Pieces counted before packing']],
    ['For your customers', 'Clean clothes without a trip', ['Pick a slot at home', 'Follow washing, ironing and delivery', 'Repeat last week’s wash']],
    ['For riders', 'One list, no phone calls', ['Pickups and deliveries in the right order', 'A scan shows who has the bag', 'Cash collected is recorded']],
    ['For your money', 'A flat price, and customers who stay yours', ['No fee or commission on orders', 'Your brand, your customer list', 'Updates and support for the year included']],
];
export const afterBuying = [
    ['Setup', 'Your brand, services, prices and pickup areas go in. Staff and riders practise.'],
    ['First week', 'Every piece has a tag. Questions about lost clothes have an answer.'],
    ['First month', 'Regular customers book from the app, and the counter gets quieter.'],
    ['After that', 'Add a branch, a hotel or another rider on the same system.'],
];

/** Why each part is worth having, for its own page. items: [gain, how, what it replaces] */
export const payoff = {
    counter: [
        ['Every piece goes back to its owner', 'Each garment gets a tag with the order number and piece count.', 'marker pen and a guess'],
        ['The same price at every counter', 'Rates fill in by garment and service, with express and hotel rates.', 'each person remembering prices'],
        ['Balances are collected', 'An advance is recorded, and what is left shows at delivery.', 'a notebook of pending payments'],
        ['Promises you can keep', 'The ready date comes from the services on the bill.', 'telling everyone “tomorrow”'],
    ],
    apps: [
        ['Bookings come in after closing', 'Customers book at night for a slot you have opened.', 'missed calls and unread chats'],
        ['Regulars come back more easily', 'One tap repeats last week’s wash, and offers bring quiet customers back.', 'waiting for them to remember you'],
        ['No arguments about a missing bag', 'A scan records each handover between rider and store.', 'one person’s word against another’s'],
        ['Keep all of what you charge', 'Your own app, with no commission on any order.', 'giving a share to a marketplace'],
    ],
};

/** What each group of features gives the laundry. */
export const featureGains = {
    counter: 'Faster billing, correct prices and no mixed-up clothes.',
    floor: 'Orders leave on time, complete and checked.',
    road: 'More orders from home, with fewer calls to the store.',
    owner: 'Clear numbers and full control, wherever you are.',
};

/** What each app earns for the owner. */
export const appGains = {
    customer: 'Customers book with you again and again, and stop calling to ask where their clothes are.',
    rider: 'You know who holds each bag and how much cash each rider collected.',
    store: 'You see late orders, low stock and the day’s sales while there is still time to act.',
};

/** What each kind of laundry gains. */
export const laundryGains = {
    shop: 'Less time at the counter and no lost garments.',
    dry: 'A record of each garment’s condition protects you in a dispute.',
    pickup: 'Take orders all day without renting a shopfront.',
    chain: 'Run every branch from one screen.',
    hotel: 'Settle linen counts and the monthly bill without a dispute.',
    hospital: 'Trace each department’s linen from collection to return.',
    hostel: 'Steady monthly income with a fixed collection routine.',
    franchise: 'The same standard everywhere, with each owner’s money kept apart.',
};
