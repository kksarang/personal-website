export const stages = [
    { name: 'One place', size: '1 branch', feel: 'You are there all day and remember everything.', next: 'Put items, prices and staff in one list, so the business does not depend on your memory.', on: ['POS billing', 'Stock', 'Sales and profit', 'Invoices'] },
    { name: 'The second place', size: '2 to 3 branches', feel: 'You cannot be in two places. The phone never stops.', next: 'Let each branch send requests and see the reply without calling you.', on: ['Orders and requests', 'Branches', 'Stock transfers', 'Approvals'] },
    { name: 'A small chain', size: '4 to 10 branches', feel: 'Managers run the branches. You see problems late.', next: 'Compare branches every morning and give each person only the access they need.', on: ['Staff and roles', 'Work list for the day', 'Deliveries', 'Branch comparison'] },
    { name: 'A known name', size: '11 branches and more', feel: 'Every branch should feel the same to a customer.', next: 'Fix prices, offers and checklists centrally, and bring customers in through your own website.', on: ['Tasks and checklists', 'Coupons', 'Customer records', 'Website and CMS'] },
];

/** What a number says, and what to do about it. */
export const signals = [
    ['An item sells out before evening', 'Send more to that branch, or raise the minimum order'],
    ['A best seller earns little', 'Check its cost, change the price or the portion'],
    ['One branch sells half of the others', 'Compare its items, hours and staff with the best one'],
    ['The same hours are always empty', 'Try an offer only for those hours'],
    ['Dues are growing', 'See who owes, and stop credit until it is paid'],
    ['A regular customer has not come', 'Call or message before they forget you'],
];

export const ownerDay = [
    ['7:00 am', 'See what every branch needs today. It is already added up.', '2 minutes'],
    ['11:00 am', 'A branch asks for a discount. You approve it from the car.', '1 tap'],
    ['3:00 pm', 'An item is low. You move it from another branch.', '1 minute'],
    ['6:00 pm', 'You check who is on shift and what is still pending.', '1 look'],
    ['9:30 pm', 'Sales, dues and best sellers are on your phone.', 'No calls'],
];

export const simple = [
    ['One list', 'Items, prices and branches are entered once. Every screen uses the same list.'],
    ['Large buttons', 'A new person can send an order after seeing it done once.'],
    ['Only what you need', 'Switch off what you do not use. It leaves the screen.'],
    ['Your words', 'Table, chair, bay, room or class. The screens use the word your team uses.'],
    ['Any screen', 'Start on the phone you have. Add a tablet or a computer later.'],
    ['A person to call', 'The people who set it up answer you on WhatsApp.'],
];
