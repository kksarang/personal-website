/** Enitexa.Ai Orders: a Shop app and an Admin app for any business that supplies its own shops.
 *  Screens are real app screens with sample data. Keep claims in line with what the apps do. */
const shot = (name) => `/assets/work/orders/${name}.webp`;

export const flow = [
    { title: 'Choose', shop: 'Staff pick products and tap in the quantity. They see names and pictures, not your prices.', admin: 'You decide which products appear in the shops, and what each one costs.', shopShot: shot('shop-sale'), adminShot: shot('admin-products') },
    { title: 'Send', shop: 'They choose when it is needed and send. The order has a number and shows as Pending.', admin: 'The order arrives with a phone alert, listed under the shop that sent it.', shopShot: shot('shop-order-pending'), adminShot: shot('admin-orders') },
    { title: 'Prepare', shop: 'The shop sees that work has started, so nobody has to call and ask.', admin: 'Every order is added up, product by product. Share the list with your staff.', shopShot: shot('shop-order-preparing'), adminShot: shot('admin-prepare') },
    { title: 'Complete', shop: 'The order turns green. Next week it can be ordered again in one tap.', admin: 'Complete the order, share the invoice as a PDF, and the sale is in your reports.', shopShot: shot('shop-order-completed'), adminShot: shot('admin-order-completed') },
];

export const changes = [
    ['Orders come by phone call, WhatsApp and paper', 'Every order arrives in one list, with a number and a time'],
    ['Someone adds up all the orders by hand', 'Total to prepare is worked out for you, item by item'],
    ['Shops call to ask if the order is ready', 'Shops see Pending, In progress or Completed on their phone'],
    ['An order is missed, or sent twice', 'A repeated tap or a bad connection cannot create a second order'],
    ['Sales are known at the end of the month', 'Today’s sales, best sellers and profit are on your phone'],
];

export const shopScreens = [
    [shot('shop-home'), 'Home', 'A large New order button, what is pending, and recent orders. WhatsApp the main store from here.'],
    [shot('shop-sale'), 'New order', 'Products by category with search. Tap to add, or type a quantity.'],
    [shot('shop-checkout'), 'Checkout', 'As soon as ready, or a date and time. One tap sends it.'],
    [shot('shop-order-preparing'), 'Track the order', 'Progress, items and the time it is needed. Download or share it as a PDF.'],
];
export const shopFeatures = ['Own login for each shop', 'No prices or sales shown to shop staff', 'Works offline and sends the order later', 'Order again from an old order', 'Weekly summary and ordering tips', 'Phones and tablets'];

export const adminGroups = [
    {
        id: 'day', name: 'Run the day', text: 'What came in, what to prepare and what is still waiting.',
        screens: [
            [shot('admin-dashboard'), 'Dashboard', 'Sales so far, orders by stage, sales trend, shop comparison and best sellers.'],
            [shot('admin-orders'), 'Orders', 'Grouped by shop. One button starts an order, the next completes it.'],
            [shot('admin-prepare'), 'Total to prepare', 'All orders added up for the day, with the quantity for each shop. Send it to staff without amounts.'],
            [shot('admin-order-preparing'), 'Order details', 'Items, total, progress, invoice and order PDF.'],
        ],
    },
    {
        id: 'stock', name: 'Products and stock', text: 'One product list for the whole business, with stock for each shop.',
        screens: [
            [shot('admin-products'), 'Products', 'Categories, pictures and prices. Switch a product off when you stop selling it.'],
            [shot('admin-product'), 'Edit a product', 'Unit, base price, minimum quantity, and a special price for chosen shops.'],
            [shot('admin-inventory'), 'Inventory', 'On hand, reserved, low and sold out. Every change keeps its reason.'],
            [shot('admin-transfers'), 'Stock transfers', 'Move stock from one shop to another: requested, sent, received.'],
        ],
    },
    {
        id: 'people', name: 'Shops and people', text: 'Open a new shop without calling a developer.',
        screens: [
            [shot('admin-branches'), 'Shops', 'Each shop with its orders today, yesterday and in the last 30 days.'],
            [shot('admin-shop'), 'One shop', 'Contact details, login, special prices and order history.'],
            [shot('admin-staff'), 'Staff', 'Give each person a role and a shop. Switch access off at any time.'],
            [shot('admin-approvals'), 'Approvals', 'Staff ask, you decide. For example, handing over goods when money is still owed.'],
        ],
    },
    {
        id: 'money', name: 'Money and control', text: 'See what earns, what costs and who changed what.',
        screens: [
            [shot('admin-analytics'), 'Analytics', 'Sales, orders and profit margin, compared with the period before. Includes tips to improve.'],
            [shot('admin-costs'), 'Making costs', 'Enter what one piece costs you. Only the owner sees this, and it gives you the margin.'],
            [shot('admin-reports'), 'Reports', 'Sales, shops, products and cancelled orders for the dates you choose.'],
            [shot('admin-audit'), 'Audit log', 'Price changes, discounts, refunds and cancellations, with name and time.'],
        ],
    },
];

export const trades = [
    ['Bakery and sweets', 'Snacks, bread and cakes for tomorrow', 'Kitchen knows how much to bake'],
    ['Grocery and supermarket', 'Items that are running low', 'Warehouse packs one list for every shop'],
    ['Restaurant with a central kitchen', 'Sauces, dough and cut vegetables', 'Kitchen prepares the total for all outlets'],
    ['Wholesale and distribution', 'Stock for each retailer', 'Godown packs, delivery staff update the drop'],
    ['Textile and footwear', 'Refills for the shop floor', 'Main store sends stock and records the transfer'],
    ['Medical and cosmetic shops', 'Daily refill list', 'Main store packs by shop'],
];

export const cmsFeatures = [
    ['Your website', 'Home, about, products and contact pages under your own domain name.'],
    ['Edit it yourself', 'Change text, photos, prices and offers from a browser, without a developer.'],
    ['Shop finder', 'Address, opening hours, phone and map for every shop.'],
    ['Customer enquiries', 'Bulk and special order requests arrive in one inbox.'],
    ['Made for Google', 'Titles, descriptions and a sitemap, so people nearby can find you.'],
];

/** [feature, in two apps, in two apps + CMS] */
export const packages = [
    ['Shop app for every shop', true, true],
    ['Admin app for owner and staff', true, true],
    ['Your name, logo and colours', true, true],
    ['Products, stock, staff and reports', true, true],
    ['Setup, sample run and training', true, true],
    ['Public website', false, true],
    ['CMS to edit the website', false, true],
    ['Enquiry inbox', false, true],
];

export const roleNames = ['Owner', 'Shop manager', 'Preparation', 'Shop staff', 'Delivery'];
export const roles = [
    ['Place an order', [1, 1, 0, 1, 0]],
    ['Prepare an order', [1, 1, 1, 0, 0]],
    ['Update a delivery', [1, 1, 0, 0, 1]],
    ['Cancel or refund', [1, 1, 0, 0, 0]],
    ['Change stock', [1, 1, 0, 0, 0]],
    ['See sales reports', [1, 1, 0, 0, 0]],
    ['Change the product list', [1, 0, 0, 0, 0]],
    ['See costs and profit', [1, 0, 0, 0, 0]],
];

export const setup = [
    ['Show us your day', 'How shops order now, who prepares, and what you want to see.'],
    ['Agree the plan', 'Features, price and dates in writing.'],
    ['Add your business', 'Logo, colours, products, prices, shops and staff logins.'],
    ['Try it with one shop', 'Run it beside your present method until everyone is comfortable.'],
    ['Open it to every shop', 'Add the other shops one by one. A new shop is a form, not a project.'],
];

export const faqs = [
    ['Is it only for bakeries?', 'No. It suits any business where shops or branches order from a main store, kitchen or warehouse. We change the product list, the words on screen and the steps to match your trade.'],
    ['Can I use it with only one shop?', 'Yes. One shop and one main store is enough to start, and you can add more shops later from the Admin app.'],
    ['Do shops see my prices and sales?', 'No. The Shop app shows products and quantities. Prices and sales are in the Admin app, and costs and profit are visible only to the owner.'],
    ['What happens when the internet drops?', 'The Shop app keeps the order on the phone and sends it when the connection returns. If a product was removed in the meantime, you are asked to decide.'],
    ['Does it work on iPhone?', 'The apps run on Android phones and tablets today. They are built with Flutter, so an iPhone version can be added to your plan.'],
    ['Does it handle GST and receipt printers?', 'Invoices and orders can be shared as PDFs. GST calculation and receipt printing are not included yet. If you need them, we add them to your plan.'],
    ['Do I need the CMS?', 'Only if you also want a public website that you can edit yourself. The two apps work without it, and the CMS can be added later.'],
    ['How much does it cost?', 'It depends on the number of shops and the changes you need. Tell us about your business and we will send a plan with the price.'],
];

const brief = (extra) => `I am interested in Enitexa.Ai Orders (Shop app and Admin app)${extra}.\n\nMy business: \nNumber of shops: \nHow shops order today: `;
const contact = (extra = '') => `/enitexa.ai/contact?type=${encodeURIComponent('Mobile app')}&brief=${encodeURIComponent(brief(extra))}`;
export const askApps = contact();
export const askCms = contact(' with the CMS and website');
