/** Enitexa MultiStore: multi-store management software with a Team app and a Manager app.
 *  Screens are real app screens with sample data. Keep claims in line with what the apps do.
 *  Prices live in multistorePricing.js. */
export const BRAND = 'Enitexa MultiStore';
export const M = '/enitexa.ai/multistore';
const shot = (name) => `/assets/multistore/${name}.webp`;

export const flow = [
    { title: 'Choose', shop: 'Staff pick what they need. They never see your prices.', admin: 'You see sales and what is waiting from every branch.', adminShot: shot('admin-dashboard'), team: shot('flow-team-1'), manager: shot('web-dashboard') },
    { title: 'Send', shop: 'The order is sent with a number and a time.', admin: 'It arrives at once with an alert, under the branch that sent it.', adminShot: shot('admin-orders'), team: shot('flow-team-2'), manager: shot('flow-manager-2') },
    { title: 'Prepare', shop: 'The branch sees that work has started. Nobody has to call.', admin: 'Start the order, print the PDF and add every order into one work list.', adminShot: shot('admin-prepare'), team: shot('flow-team-3'), manager: shot('flow-manager-3') },
    { title: 'Done', shop: 'The order turns green. Order again in one tap.', admin: 'Complete it and share the invoice. The sale is in your reports.', adminShot: shot('admin-order-completed'), team: shot('flow-team-4'), manager: shot('flow-manager-4') },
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
        id: 'stock', name: 'Products and stock', text: 'One product list for the whole business. Inventory and transfers are switched on if you need them.',
        screens: [
            [shot('admin-products'), 'Products', 'Categories, pictures and prices. Switch a product off when you stop selling it.'],
            [shot('admin-product'), 'Edit a product', 'Unit, base price, minimum quantity, and a special price for chosen shops.'],
            [shot('admin-inventory'), 'Inventory', 'On hand, reserved, low and sold out. Every change keeps its reason.'],
            [shot('admin-transfers'), 'Stock transfers', 'Move stock from one shop to another: requested, sent, received.'],
        ],
    },
    {
        id: 'people', name: 'Shops and people', text: 'Open a new shop without calling a developer. Staff accounts are switched on if you need them.',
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

/** order: a sample list from two shops, used to show the total. [product, shop A, shop B] */
export const trades = [
    { id: 'bakery', name: 'Bakery and sweets', main: 'Kitchen', when: 'Every evening, for the next morning', gain: 'The kitchen knows how much to bake before the first tray goes in.', order: [['Puffs', 60, 45], ['Milk bread', 20, 25], ['Laddu, box', 12, 8]] },
    { id: 'grocery', name: 'Grocery and supermarket', main: 'Warehouse', when: 'Daily, when shelves run low', gain: 'The warehouse packs from one list and knows which shop gets what.', order: [['Rice, 10 kg', 14, 9], ['Cooking oil, 1 L', 48, 36], ['Bath soap', 72, 60]] },
    { id: 'restaurant', name: 'Restaurants with a central kitchen', main: 'Central kitchen', when: 'After closing, for the next day', gain: 'Base sauces and dough are made once, in the right quantity for every outlet.', order: [['Tomato gravy, litres', 18, 12], ['Parotta dough, kg', 25, 30], ['Marinated chicken, kg', 16, 14]] },
    { id: 'wholesale', name: 'Wholesale and distribution', main: 'Godown', when: 'Whenever a retailer needs stock', gain: 'Retailers order without a phone call, and the packing list builds itself.', order: [['Biscuit cartons', 10, 6], ['Water, case of 12', 40, 25], ['Snack packs, box', 15, 22]] },
    { id: 'textile', name: 'Textile and footwear', main: 'Main store', when: 'Weekly refill', gain: 'Fast sizes go back to the shops that sold them, with a record of each request.', order: [['White shirt, size 40', 12, 8], ['Dhoti, 2 m', 30, 18], ['Sandals, size 8', 10, 14]] },
    { id: 'medical', name: 'Medical and cosmetic shops', main: 'Main store', when: 'Daily refill list', gain: 'One clear list replaces calls and handwritten slips from each counter.', order: [['Face wash', 24, 18], ['Bandage roll', 40, 30], ['Hand sanitiser', 20, 26]] },
    { id: 'fresh', name: 'Fruit, vegetables, fish and meat', main: 'Buying team', when: 'Night before the market', gain: 'You buy what the shops asked for, not what you guess.', order: [['Tomato, kg', 45, 38], ['Banana, kg', 30, 42], ['Chicken, kg', 55, 40]] },
    { id: 'office', name: 'Franchises and service branches', main: 'Head office', when: 'Weekly or monthly supplies', gain: 'Branches ask for supplies in one place, and head office sees who used what.', order: [['Uniform sets', 6, 4], ['Printed bags', 500, 350], ['Cleaning kit', 3, 2]] },
];

export const cmsFeatures = [
    ['Your website', 'Home, about, products and contact pages under your own domain name.'],
    ['Edit it yourself', 'Change text, photos, prices and offers from a browser, without a developer.'],
    ['Shop finder', 'Address, opening hours, phone and map for every shop.'],
    ['Customer enquiries', 'Bulk and special order requests arrive in one inbox.'],
    ['Made for Google', 'Titles, descriptions and a sitemap, so people nearby can find you.'],
];

/** status: core | module (built, switched on at setup if needed) | order (built to order) | later */
export const featureStatus = {
    core: 'Included',
    module: 'Included, on request',
    order: 'Built to order',
    later: 'Not included yet',
};
/** [feature, what it does, apps, status] */
export const features = [
    { group: 'Ordering', items: [
        ['Product list with pictures', 'Categories, search and large plus and minus buttons', 'Team', 'core'],
        ['Choose when it is needed', 'As soon as ready, or a date and time', 'Team', 'core'],
        ['Minimum quantity', 'Set the smallest quantity a shop can order for each product', 'Both', 'core'],
        ['Order again', 'Repeat an old order and change only what is different', 'Team', 'core'],
        ['Order for a shop', 'Head office can enter an order when a shop calls', 'Manager', 'core'],
        ['Works offline', 'The order waits on the phone and goes when the connection returns', 'Team', 'core'],
        ['No duplicate orders', 'A second tap or a retry does not create a second order', 'Both', 'core'],
    ] },
    { group: 'Preparing and tracking', items: [
        ['Three clear stages', 'Pending, In progress and Completed, in both apps', 'Both', 'core'],
        ['Total to prepare', 'All orders for the day added up, item by item, with the share of each shop', 'Manager', 'core'],
        ['Send the list to staff', 'Share the total as text or PDF, without amounts', 'Manager', 'core'],
        ['New order alert', 'A banner in the app and a notification on the phone', 'Manager', 'core'],
        ['Orders grouped by shop', 'Search, filter by stage and open any order', 'Manager', 'core'],
        ['Delivery tracking', 'Assign a person, send out, delivered or failed', 'Manager', 'module'],
        ['Kitchen or packing screen', 'A simple screen for the people who prepare', 'Manager', 'module'],
    ] },
    { group: 'Products and prices', items: [
        ['One product list', 'Name, category, unit, price, picture and list number', 'Manager', 'core'],
        ['Special prices', 'A different price list for chosen shops', 'Manager', 'core'],
        ['Prices hidden from shops', 'Shop staff see products and quantities only', 'Team', 'core'],
        ['Inventory', 'On hand, reserved, low and sold out for each shop', 'Manager', 'module'],
        ['Stock transfers', 'Request, send and receive stock between shops', 'Manager', 'module'],
        ['Coupons and discounts', 'Percentage or amount, with a smallest order value', 'Manager', 'module'],
    ] },
    { group: 'Shops and people', items: [
        ['Add a shop yourself', 'Name, address, phone and login in one form', 'Manager', 'core'],
        ['Login for each shop', 'Make a new password or close the login at any time', 'Manager', 'core'],
        ['Approvals', 'Requests that need the owner’s decision come to one screen', 'Manager', 'core'],
        ['Staff accounts and roles', 'Owner, manager, preparation, shop and delivery roles', 'Manager', 'module'],
        ['WhatsApp button', 'Shops message the main store about an order in one tap', 'Both', 'core'],
    ] },
    { group: 'Sales, costs and reports', items: [
        ['Dashboard', 'Sales today, orders by stage, best sellers and shop comparison', 'Manager', 'core'],
        ['Business analytics', '7 days, 4 weeks or 12 weeks, compared with the period before', 'Manager', 'core'],
        ['Profit margin', 'Enter the cost of one piece to see what each product earns', 'Manager', 'core'],
        ['Tips to improve', 'Simple suggestions worked out from your own numbers', 'Both', 'core'],
        ['Reports as PDF or CSV', 'Choose the dates and open the file in Excel', 'Manager', 'core'],
        ['Invoice and order PDF', 'Download, print or share on WhatsApp', 'Both', 'core'],
        ['Payment records', 'Cash, UPI and part payments against an order', 'Manager', 'module'],
        ['GST calculation', 'Tax rates on invoices', 'Manager', 'later'],
        ['Receipt printer', 'Bluetooth or network printing', 'Both', 'later'],
    ] },
    { group: 'POS billing', items: [
        ['POS on a tablet', 'Large buttons for a counter, a table or a queue', 'Team', 'order'],
        ['POS as a Windows application', 'Item codes, barcode scanner and keyboard', 'Team', 'order'],
        ['Hold and reopen a bill', 'For a table, a room or a waiting customer', 'Team', 'order'],
        ['Cash, UPI and card', 'Totals for each counter at the end of the day', 'Both', 'order'],
        ['Returns and exchanges', 'Find the bill, take the item back, ask for approval', 'Both', 'order'],
    ] },
    { group: 'Security', items: [
        ['Your own database', 'Your data is kept apart from every other business', 'Both', 'core'],
        ['Audit log', 'Who changed a price, gave a discount or cancelled an order, and when', 'Manager', 'core'],
        ['Rules on the server', 'Prices and permissions are checked on the server, not only on the phone', 'Both', 'core'],
        ['Access ends at once', 'Close a login and it stops working immediately', 'Manager', 'core'],
    ] },
    { group: 'More for your business', items: [
        ['Website', 'Home, products, shops and contact pages for your customers', 'Web', 'order'],
        ['CMS', 'Change the text, pictures and offers on the website yourself', 'Web', 'order'],
        ['iPhone version', 'The apps are made with Flutter, so iPhone can be added', 'Both', 'order'],
        ['Malayalam or another language', 'The words on the screens can be translated', 'Both', 'order'],
        ['Links to other software', 'Accounting, billing or your own system', 'Both', 'order'],
    ] },
];
export const featureCount = features.reduce((n, g) => n + g.items.length, 0);

/** A usual plan. The written plan for each customer has the real dates. */
export const timeline = [
    ['Day 1', 'Demo and questions', 'A call with both apps open. We go through how your shops order today.', 'You decide if it fits'],
    ['Day 2 to 3', 'Written plan', 'Features, number of shops, price and dates in one document.', 'You approve and pay'],
    ['Week 1', 'Your business goes in', 'Logo, colours, products, prices, shops and logins.', 'You check the product list'],
    ['Week 2', 'One shop starts', 'One shop orders through the app beside your present method. We fix what does not suit.', 'You approve the rollout'],
    ['Week 3', 'Every shop joins', 'The other shops get their logins and a short training.', 'The old method stops'],
];
export const weNeed = ['Your logo and business name', 'Product list with units and prices, in Excel or on paper', 'Names, addresses and phone numbers of the shops', 'One person who can answer our questions', 'Android phones or tablets for the shops and the main store'];
export const youGet = ['Team app and Manager app with your name and logo', 'An install link for every phone', 'Owner login, and a login for each shop', 'Your own database, separate from other businesses', 'Training for the main store and the shops', 'A short guide in simple language'];

export const faqGroups = [
    { title: 'The product', items: [
        ['What is multi-store management software?', 'Software that lets one business run several shops or branches from one place. In MultiStore, the shops send orders from a Team app, and the owner manages orders, products, prices and sales from a Manager app.'],
        ['Is it only for shops?', 'No. Any business where a team works in one place and is managed from another can use it. Orders, approvals, branches and reports are ready. Bookings, job visits, attendance and other activities are built for you, with a price agreed first.'],
        ['Do you have a POS for tablet and Windows?', 'Yes, built to order. You can make a test bill on the POS page now. The installed version is made with your items, bill format, tax and printer, and works on the same account as your branches.'],
        ['Is it only for big chains?', 'No. One main store and one shop is enough to start. You can add shops from the Manager app as you grow.'],
        ['Do shops see my prices and sales?', 'No. The Team app shows products and quantities. Sales are in the Manager app, and costs and profit are visible only to the owner.'],
        ['What happens when the internet drops?', 'On a phone or tablet, the Team app keeps the order and sends it when the connection returns. If a product was removed in the meantime, you are asked to decide.'],
        ['Can customers order from it?', 'Not in the standard product. It is for orders between your shops and your main store. We can build a customer website or app that connects to it.'],
        ['Does it handle GST and receipt printers?', 'Invoices and orders can be shared as PDFs. GST calculation and receipt printing are not included yet. If you need them, tell us before you order and we will put them in your plan.'],
    ] },
    { title: 'Phones and setup', items: [
        ['Does it work on tablets and on the web?', 'Yes. Both apps have a phone layout and a wide layout for tablets and computers. We install them on Android phones and tablets, and set up the web version during setup. An iPhone app can be built to order.'],
        ['How do we install it?', 'We send a link for each app. You open it on the phone and install. If you want the apps on Google Play under your own name, we can plan that too.'],
        ['How long does setup take?', 'About three weeks in a usual plan, including one week with a single shop. A small business with a ready product list can be faster.'],
        ['Can you add our products for us?', 'Yes. Send the list in Excel or as photos of your price list. Adding the first list is part of setup.'],
    ] },
    { title: 'Payment and ownership', items: [
        ['What is the difference between monthly, yearly and one-time?', 'Monthly and yearly are subscriptions: we host the system and keep it updated. One-time is a licence: you pay once, and the system runs on a cloud account in your name.'],
        ['Is anything paid on this website?', 'No. You send an order request. We confirm the plan with you in writing, then send an invoice with the payment details.'],
        ['Are there costs after a one-time payment?', 'Yes. The cloud account is billed to you by the provider, usually about 25 US dollars a month. Updates and support are included for the first year, and after that they are optional.'],
        ['What happens to our data if we stop?', 'The data is yours. Ask for it before the subscription ends and we will send you a copy.'],
        ['Can we move from monthly to yearly?', 'Yes, at any renewal. Your shops and data stay as they are.'],
    ] },
];

/** Who can do what, when the staff roles module is switched on. */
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
