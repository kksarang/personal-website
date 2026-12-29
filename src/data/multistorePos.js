/** Sample catalogues for the POS demo, and what the POS page says.
 *  item: [code, name, price in rupees, group]. The POS itself is built to order; keep that clear. */
const items = (text) => text.split('|').map((row, i) => { const [name, price, group] = row.split(','); return { code: String(101 + i), name, price: Number(price), group }; });

export const counters = [
    { id: 'grocery', name: 'Supermarket', bill: ['Walk-in', 'Home delivery'], items: items('Rice 5 kg,340,Staples|Sugar 1 kg,48,Staples|Coconut oil 1 L,210,Staples|Milk 500 ml,28,Dairy|Curd 200 ml,20,Dairy|Eggs (12),84,Dairy|Biscuits,30,Snacks|Banana chips,60,Snacks|Bath soap,42,Home|Dish wash bar,25,Home|Floor cleaner,110,Home|Water 1 L,20,Snacks') },
    { id: 'restaurant', name: 'Restaurant', bill: ['Table 1', 'Table 2', 'Table 3', 'Table 4', 'Takeaway'], items: items('Chicken biryani,180,Rice|Veg meals,110,Rice|Fried rice,150,Rice|Parotta,15,Breads|Appam,14,Breads|Chapati,15,Breads|Chicken curry,140,Curries|Egg roast,70,Curries|Kadala curry,60,Curries|Lime juice,30,Drinks|Tea,15,Drinks|Coffee,25,Drinks') },
    { id: 'textile', name: 'Textile shop', bill: ['Walk-in', 'Exchange'], items: items('Shirt 40,899,Men|Shirt 42,899,Men|Dhoti 2 m,450,Men|Jeans 32,1299,Men|Kurti M,749,Women|Kurti L,749,Women|Cotton saree,1450,Women|Leggings,299,Women|Kids T-shirt,349,Kids|Kids frock,599,Kids|School uniform,850,Kids|Socks (3),150,Kids') },
    { id: 'salon', name: 'Salon', bill: ['Chair 1', 'Chair 2', 'Chair 3'], items: items('Haircut,200,Hair|Hair wash,150,Hair|Hair colour,900,Hair|Hair spa,1100,Hair|Beard trim,100,Face|Facial,800,Face|Clean-up,450,Face|Threading,50,Face|Manicure,400,Hands and feet|Pedicure,500,Hands and feet|Shampoo,320,Products|Hair serum,450,Products') },
    { id: 'auto', name: 'Garage', bill: ['Bay 1', 'Bay 2', 'Bay 3'], items: items('General service,1800,Labour|Brake work,600,Labour|Wheel alignment,500,Labour|Car wash,350,Labour|Engine oil,1450,Parts|Oil filter,280,Parts|Brake pads,1600,Parts|Wiper blade,320,Parts|Battery,5200,Parts|Air filter,390,Parts|Coolant 1 L,260,Parts|Bulb,90,Parts') },
    { id: 'laundry', name: 'Laundry', bill: ['Drop-off', 'Pickup', 'Express'], items: items('Shirt wash,30,Wash and iron|Trousers wash,35,Wash and iron|Saree wash,90,Wash and iron|Bedsheet,60,Wash and iron|Shirt iron,12,Iron only|Trousers iron,12,Iron only|Saree iron,40,Iron only|Suit dry clean,350,Dry clean|Blanket,250,Dry clean|Curtain,120,Dry clean|Shoes,300,Dry clean|Jacket,280,Dry clean') },
    { id: 'hotel', name: 'Hotel', bill: ['Room 201', 'Room 202', 'Room 204'], items: items('Room night,2400,Stay|Extra bed,600,Stay|Late check-out,800,Stay|Breakfast,180,Food|Meals,220,Food|Tea,25,Food|Water 1 L,30,Food|Shirt laundry,50,Services|Airport pickup,1200,Services|City tour,1800,Services|Bike rent,700,Services|Spa,1500,Services') },
];

export const posModes = [
    ['Tablet', 'Large buttons for a counter, a table or a queue. Carry it to the customer.', 'Cafes, restaurants, salons, small shops, exhibitions'],
    ['Windows application', 'A dense list for long bills. Type a code or scan a barcode, and press Enter.', 'Supermarkets, textile, hardware and medical shops'],
    ['Phone', 'Take an order or a payment away from the counter.', 'Delivery, field service, door-to-door sales'],
];

export const posDoes = [
    ['Bill fast', 'Tap, search, type a code or scan. Change quantity, give a discount, take cash, UPI or card.'],
    ['Hold a bill', 'Park a bill for a table, a room or a customer who forgot something, and open it again.'],
    ['Any business', 'Sell goods, services, time, rooms or packages. The words and buttons match your trade.'],
    ['Order stock from the counter', 'The same person who bills can send an order to the main store.'],
    ['Close the day', 'Cash, UPI and card are added up for each counter and each person.'],
    ['Returns with control', 'Find the old bill and take an item back. Large returns wait for a manager.'],
    ['Print or share', 'Receipt printer, A4 invoice, PDF or WhatsApp.'],
    ['Tax on the bill', 'GST rates by product, with a report for your accountant.'],
];

export const posHardware = [
    ['Windows computer', 'Windows 10 or 11. Your present billing computer may be enough'],
    ['Android tablet', '10 inches or larger is comfortable'],
    ['Barcode scanner', 'USB or Bluetooth, the kind that types like a keyboard'],
    ['Receipt printer', '58 mm or 80 mm. Tell us the model, and we test it'],
    ['Cash drawer', 'Opens through the receipt printer'],
    ['Second screen', 'Shows the bill to the customer. Optional'],
];

export const posSteps = [
    ['A customer buys', 'The counter makes the bill on a tablet or on Windows.'],
    ['Stock goes down', 'The branch and the owner see what is left.'],
    ['The branch orders more', 'From the same screen, before the shelf is empty.'],
    ['The main store sends it', 'Every branch’s order is added up in one list.'],
    ['The owner sees it all', 'Sales, stock, orders and staff for every branch.'],
];
