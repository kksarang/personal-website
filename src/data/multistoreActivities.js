/** What a business can run on MultiStore. status uses the keys of featureStatus in multistore.js:
 *  core (ready, in every plan), module (ready, switched on at setup), order (we build it for you). */
export const activityGroups = [
    { name: 'Selling', items: [
        { id: 'pos', name: 'POS billing', team: 'Bills a customer on a tablet, the web or Windows', manager: 'Sees each counter’s sales', status: 'order' },
        { id: 'tables', name: 'Tables, tokens and rooms', team: 'Keeps a bill open for a table or room', manager: 'Sees what is open now', status: 'order' },
        { id: 'offers', name: 'Coupons and discounts', team: 'Uses a coupon that is allowed', manager: 'Creates offers and sets limits', status: 'module' },
        { id: 'returns', name: 'Returns and exchanges', team: 'Finds the bill and takes the item back', manager: 'Approves large returns', status: 'order' },
        { id: 'memberships', name: 'Memberships and packages', team: 'Checks the balance and uses a visit', manager: 'Sees who is due to renew', status: 'order' },
    ] },
    { name: 'Daily work', items: [
        { id: 'orders', name: 'Orders and requests', team: 'Sends what is needed, and when', manager: 'Sees every request in one list and starts it', status: 'core' },
        { id: 'prepare', name: 'Work list for the day', team: 'Sees when work has started', manager: 'Gets all requests added up, item by item', status: 'core' },
        { id: 'approvals', name: 'Approvals', team: 'Asks before doing something unusual', manager: 'Says yes or no, with a note', status: 'core' },
        { id: 'delivery', name: 'Deliveries', team: 'Marks sent out, delivered or failed', manager: 'Gives each delivery to a person', status: 'module' },
        { id: 'jobs', name: 'Job cards and visits', team: 'Opens the job, adds photos, closes it', manager: 'Plans who goes where', status: 'order' },
        { id: 'bookings', name: 'Bookings', team: 'Sees the day’s appointments', manager: 'Sets times, staff and limits', status: 'order' },
        { id: 'tasks', name: 'Tasks and checklists', team: 'Ticks off opening, closing and cleaning', manager: 'Sees what was missed', status: 'order' },
    ] },
    { name: 'Stock and supply', items: [
        { id: 'stock', name: 'Stock and transfers', team: 'Counts, receives and asks for stock', manager: 'Sees low stock and moves it between branches', status: 'module' },
        { id: 'purchase', name: 'Suppliers and purchase', team: 'Checks goods in', manager: 'Sends purchase orders', status: 'order' },
        { id: 'production', name: 'Production and recipes', team: 'Records what was made', manager: 'Sees material used and wasted', status: 'order' },
        { id: 'assets', name: 'Machines and repairs', team: 'Reports a fault with a photo', manager: 'Plans service dates', status: 'order' },
    ] },
    { name: 'People and places', items: [
        { id: 'branches', name: 'Branches', team: 'Has its own login', manager: 'Opens, edits and closes a branch', status: 'core' },
        { id: 'staff', name: 'Staff and roles', team: 'Sees only their own work', manager: 'Decides who can do what', status: 'module' },
        { id: 'attendance', name: 'Attendance and shifts', team: 'Marks in and out', manager: 'Plans shifts and sees hours', status: 'order' },
    ] },
    { name: 'Money', items: [
        { id: 'sales', name: 'Sales and profit', team: 'Does not see the totals', manager: 'Sees sales, best sellers and margin', status: 'core' },
        { id: 'invoices', name: 'Invoices and PDFs', team: 'Shares the order as a PDF', manager: 'Shares the invoice', status: 'core' },
        { id: 'payments', name: 'Payments and dues', team: 'Records cash, UPI or part payment', manager: 'Sees what is still owed', status: 'module' },
        { id: 'expenses', name: 'Expenses', team: 'Adds a bill with a photo', manager: 'Approves it and sees the month', status: 'order' },
    ] },
    { name: 'Customers', items: [
        { id: 'customers', name: 'Customer records', team: 'Finds a customer and their history', manager: 'Sees who comes back', status: 'order' },
        { id: 'customerapp', name: 'Customer app', team: 'Receives orders from customers', manager: 'Sets prices, offers and areas', status: 'order' },
        { id: 'partnerapp', name: 'Delivery partner app', team: 'Picks up, follows the map, collects cash', manager: 'Sees each rider and the cash to receive', status: 'order' },
        { id: 'website', name: 'Website and CMS', team: 'Answers enquiries', manager: 'Changes text, photos and offers', status: 'order' },
    ] },
];
export const activities = activityGroups.flatMap((g) => g.items);

const ALWAYS = ['orders', 'approvals', 'branches', 'sales', 'invoices'];
/** [id, name, team, manager, team sends, manager answers, picks on top of ALWAYS] */
export const sectors = [
    { name: 'Shops', list: [
        ['grocery', 'Grocery and supermarket', 'Cashier', 'Owner', '48 packs of oil needed by tomorrow', 'Packed. Leaving at 9 am', 'pos stock customerapp partnerapp'],
        ['textile', 'Textile and footwear', 'Shop staff', 'Owner', 'White shirt, size 40, is finished', '12 coming from Branch 2', 'pos stock returns offers'],
        ['medical', 'Medical and cosmetic shops', 'Counter staff', 'Owner', 'Face wash is low', 'Added to today’s order', 'pos stock purchase payments'],
        ['electronics', 'Mobile and electronics', 'Sales staff', 'Store manager', 'Customer asks for ₹500 off', 'Approved, ₹300', 'pos stock jobs returns'],
        ['hardware', 'Hardware and building materials', 'Counter staff', 'Owner', '20 bags of cement for a credit customer', 'Old dues first, then send', 'pos stock payments delivery'],
        ['books', 'Books, gifts and stationery', 'Shop staff', 'Owner', 'Class 6 sets are selling fast', '50 more on the way', 'pos stock offers'],
        ['fresh', 'Fruit, vegetables, fish and meat', 'Shop staff', 'Buying team', '45 kg tomato for the morning', 'Noted for the market', 'pos prepare purchase'],
    ] },
    { name: 'Food', list: [
        ['bakery', 'Bakery and sweets', 'Shop staff', 'Kitchen', '60 puffs and 20 bread for the morning', 'Kitchen has started', 'pos prepare production delivery'],
        ['restaurant', 'Restaurant and cloud kitchen', 'Waiter', 'Kitchen and owner', 'Table 4: two biryani, one lime', 'Ready in 10 minutes', 'pos tables customerapp partnerapp'],
        ['cafe', 'Cafe, tea and juice shops', 'Counter staff', 'Owner', 'Milk will finish by 5 pm', 'Sending two cases', 'pos tables stock offers'],
        ['catering', 'Catering and events', 'Event team', 'Office', 'Guest count is now 250', 'Menu quantity updated', 'jobs production payments customers'],
    ] },
    { name: 'Services', list: [
        ['laundry', 'Laundry and dry cleaning', 'Store and rider', 'Owner', '12 items collected', 'Ready on Friday, 5 pm', 'pos payments customerapp partnerapp'],
        ['service', 'Repair, cleaning and field service', 'Technician', 'Office', 'Job done. Photos added', 'Checked. Invoice sent', 'jobs customers payments staff'],
        ['auto', 'Garage and car wash', 'Mechanic', 'Service manager', 'Brake pads also need changing', 'Customer agreed. Go ahead', 'pos jobs stock customers'],
        ['print', 'Printing and photo studio', 'Front desk', 'Production', '200 cards, matt finish', 'Printing starts at 2 pm', 'pos jobs payments'],
        ['rental', 'Rental of goods and vehicles', 'Counter staff', 'Owner', 'Two chairs came back damaged', 'Hold the deposit', 'pos bookings assets payments'],
        ['courier', 'Courier and transport', 'Driver', 'Dispatcher', 'Delivered, 11:20 am', 'Next stop is Aluva', 'delivery jobs expenses staff'],
    ] },
    { name: 'Health and beauty', list: [
        ['clinic', 'Clinics and labs', 'Front desk', 'Practice manager', 'Two people waiting for 11 am', 'Moved one to the next room', 'bookings customers payments attendance'],
        ['salon', 'Salon and spa', 'Stylist', 'Owner', 'Hair colour is running low', 'Ordered for tomorrow', 'pos bookings memberships customers'],
        ['gym', 'Gym and fitness', 'Trainer', 'Owner', 'Treadmill 3 has stopped', 'Service is booked', 'memberships attendance assets payments'],
    ] },
    { name: 'Education', list: [
        ['education', 'Schools and colleges', 'Teachers', 'Principal', '40 notebooks needed for class 6', 'Approved. Collect at the store', 'attendance tasks payments website'],
        ['training', 'Tuition and training centres', 'Tutor', 'Centre head', 'Evening batch is full', 'New batch opens on Monday', 'bookings attendance payments customers'],
    ] },
    { name: 'Stay and property', list: [
        ['hotel', 'Hotels and homestays', 'Front desk', 'Manager', 'Room 204 needs towels', 'Housekeeping is going up', 'pos tables bookings tasks'],
        ['property', 'Apartments and offices', 'Caretaker', 'Property manager', 'Lift is making a noise', 'Technician comes at 3 pm', 'jobs assets payments expenses'],
        ['turf', 'Turf, courts and play areas', 'Ground staff', 'Owner', '7 pm slot was cancelled', 'Opened for booking again', 'pos bookings memberships payments'],
    ] },
    { name: 'Making and supply', list: [
        ['wholesale', 'Wholesale and distribution', 'Sales person', 'Warehouse', '10 cartons for City Store', 'On today’s van', 'prepare stock delivery payments'],
        ['factory', 'Small factories and units', 'Line supervisor', 'Production head', 'Batch 12 is finished', 'Start batch 13', 'production stock purchase attendance'],
        ['sites', 'Construction and site work', 'Site supervisor', 'Head office', 'Cement for two days left', 'Order sent to the supplier', 'stock attendance expenses purchase'],
        ['farm', 'Farms and dairies', 'Farm staff', 'Owner', '180 litres collected today', 'Van leaves at 6 am', 'production delivery stock expenses'],
        ['office', 'Franchises and head offices', 'Branch team', 'Head office', 'Six uniform sets needed', 'Approved for this month', 'stock staff tasks website'],
    ] },
    { name: 'Other', list: [
        ['other', 'Something else', 'Your team', 'You', 'We need this today', 'Done', 'pos tasks staff'],
    ] },
].map((s) => ({ name: s.name, list: s.list.map(([id, name, team, manager, ask, answer, picks]) => ({ id, name, sector: s.name, team, manager, says: [ask, answer], picks: [...ALWAYS, ...picks.split(' ')] })) }));
export const businessTypes = sectors.flatMap((s) => s.list);
