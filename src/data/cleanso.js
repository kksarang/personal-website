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
    ['Which countries is it for?', 'We are planning for India, the UAE and the wider GCC, with local currency and tax settings.'],
];
