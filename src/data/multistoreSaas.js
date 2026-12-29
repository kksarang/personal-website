import { inr, plans } from './multistorePricing';

/** Yearly price spread over 365 days, rounded up so we never show less than it costs. */
export const perDay = (plan) => Math.ceil(plan.year / 365);
export const FROM_DAY = inr(perDay(plans[0]));

/** [topic, software on one computer, MultiStore] */
export const saasCompare = [
    ['To begin', 'A licence, an installation and often a server', `A subscription from ${inr(plans[0].month)} a month`],
    ['Where it opens', 'On the computer where it is installed', 'On your phone, tablet and web browser'],
    ['A new branch', 'Install and set up everything again', 'Add the branch and give it a login'],
    ['New versions', 'Someone visits, or you stay on the old one', 'We update it. Included in the subscription'],
    ['Numbers from every branch', 'Collected by phone at night', 'On one screen through the day'],
    ['A computer breaks', 'Your data may be lost with it', 'Sign in on another one and continue'],
    ['If you stop', 'The money is already spent', 'Stop after the paid month. We send your data'],
];

export const saasIncluded = [
    ['Hosting', 'No server to buy or look after'],
    ['Updates', 'You always have the current version'],
    ['Support', 'Help on WhatsApp and phone'],
    ['Your own database', 'Separate from every other business'],
    ['Both ready apps', 'Team app and Manager app, with your name and logo'],
    ['Training', 'For the main store and every branch'],
];

export const saasClean = [
    ['shop-home', 'Your team sees their work', 'Products, orders and nothing about sales or costs.'],
    ['admin-dashboard', 'You see the day', 'What needs an answer is at the top.'],
    ['admin-prepare', 'The kitchen or store sees a list', 'Every branch already added up.'],
];

export const saasFaqs = [
    ['What does SaaS mean?', 'Software as a service. You do not buy and install a program. You subscribe, sign in and use it, and we host it, update it and support it.'],
    ['Why is the price so low?', 'Every business uses the same tested platform, so nobody pays to build it from the beginning. You pay for your setup and your number of branches.'],
    ['Is my data mixed with other businesses?', 'No. Every business has its own separate database. If you leave, ask before the subscription ends and we send you a copy.'],
    ['Is everything ready today?', 'The Team app and Manager app are ready, and that is what the plans include. One POS counter is also in every plan and is built to order for you. Customer and delivery partner apps are built to order with a price agreed first.'],
    ['Can I pay once and own it?', 'Yes. The one-time licence runs on a cloud account in your name. Hosting is then billed to you by the cloud provider.'],
];

/** What each person gains: [who, gain, points] */
export const gains = [
    ['For you, the owner', 'Leave the shop and still know what is happening', ['Sales and cash from every branch, live', 'Discounts and returns wait for your yes', 'Best sellers and low stock without asking']],
    ['For the counter', 'Bill faster, with fewer mistakes', ['Prices come from one list', 'Bills stay open for a table or room', 'App orders arrive on the same screen']],
    ['For your branches', 'Stock arrives before it runs out', ['Order in a minute from a phone', 'See when it is packed and sent', 'Every branch’s order is added up for you']],
    ['For your customers', 'Easy to order, so they come back', ['Order from your own app', 'Follow it to the door', 'Repeat the last order in two taps']],
    ['For delivery', 'No calls for directions, no missing cash', ['Address, map and notes together', 'A code confirms each delivery', 'Cash to hand over is counted']],
    ['For your money', 'A cost you know before the month starts', ['One price for your number of branches', 'No charge for users, items or orders', 'No server to buy, nobody to pay for updates']],
];

/** What changes after buying: [when, what] */
export const afterBuying = [
    ['First day', 'Your name, logo, items and prices are in. Your team signs in.'],
    ['First week', 'One branch works on it every day. Bills and orders stop living on paper.'],
    ['First month', 'You see which items sell, which branch is slow and who still has to pay.'],
    ['After that', 'Open a new branch by adding it. The same items, prices and reports are there.'],
];

/** Why each part is worth having, for its own page. items: [gain, how, what it replaces] */
export const payoff = {
    team: [
        ['Every order arrives as it was meant', 'Staff pick from your list, so names and quantities are always clear.', 'a hurried call or a handwritten slip'],
        ['Fewer forgotten items', 'Repeat last week’s order, and see usual items that are not ordered yet.', 'remembering the list at closing time'],
        ['New staff can order on day one', 'Pictures, large buttons and one way to send an order.', 'days of training for each new person'],
    ],
    manager: [
        ['The day’s work list is ready', 'Every branch’s order is added up, item by item.', 'adding up slips by hand each night'],
        ['Decisions reach you anywhere', 'Requests that need your yes come to one screen on your phone.', 'staff waiting until you are back'],
        ['You know which product earns', 'Enter what one piece costs and see the margin on each product.', 'guessing profit from sales alone'],
        ['Changes have a name and a time', 'Price changes, discounts and cancellations stay in the audit log.', 'asking around to find out who did it'],
    ],
    pos: [
        ['Customers wait less', 'Tap, search or scan. The price and the total fill in by themselves.', 'a calculator and a paper bill book'],
        ['The drawer matches at closing', 'Cash, UPI and card are added up for each counter and each person.', 'counting cash and searching UPI messages'],
        ['No open bill is forgotten', 'Tables, rooms and waiting customers keep their bill until they pay.', 'notes pinned beside the counter'],
        ['Returns stay in your hands', 'Large returns wait for a manager before money goes back.', 'finding out about them later'],
    ],
    billing: [
        ['Invoices are made for you', 'The invoice comes from the order. Share it as a PDF or print it.', 'typing the same items a second time'],
        ['Compare weeks in seconds', 'Sales by day, branch and product for any dates you choose.', 'waiting for the month-end total'],
        ['Your accountant gets a file', 'Download reports as PDF, or open them in Excel.', 'handing over a stack of bill books'],
    ],
    activities: [
        ['Start small', 'Switch on what you need today. The rest waits until you grow.', 'learning a large system all at once'],
        ['Enter things once', 'Your team and your managers work on the same request.', 'copying from a notebook into Excel'],
        ['One login for the business', 'Orders, stock, staff and sales sit in the same place.', 'a separate app or register for each job'],
    ],
    price: [
        ['Your bill stays the same as orders grow', 'Products and orders are unlimited in every plan.', 'paying more for every order'],
        ['Nothing to install or maintain', 'Hosting, updates and support come with the subscription.', 'a server and a technician on call'],
        ['Your team is trained', 'We set up your items and prices and train the main store and each branch.', 'working it out from a manual'],
    ],
    demo: [
        ['Orders reach the counter by themselves', 'What the customer orders is on the counter screen at once.', 'taking orders over the phone in the rush'],
        ['Riders and cash are accounted for', 'A code confirms delivery, and cash to hand over is counted.', 'calling the rider to ask where they are'],
        ['You watch without interrupting', 'The manager sees each step as it happens.', 'asking the counter for an update'],
    ],
};

/** What each group of features gives the business. */
export const featureGains = {
    Ordering: 'Orders arrive complete, once, and on time.',
    'Preparing and tracking': 'Make the right amount and answer fewer calls.',
    'Products and prices': 'Change a price once and every branch has it.',
    'Shops and people': 'Grow the team and keep control.',
    'Sales, costs and reports': 'Decide from today’s numbers.',
    'POS billing': 'Shorter queues and a drawer that matches.',
    Security: 'Your data stays yours.',
    'More for your business': 'The system fits the way you work.',
};
