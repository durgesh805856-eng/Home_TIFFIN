/* Sample data shown in the UI. Change or add anything here. */
const CATEGORIES = [
  ['North Indian', '🍛'],
  ['South Indian', '🥘'],
  ['Rajasthani', '🫓'],
  ['Punjabi', '🥣'],
  ['Gujarati', '🍲'],
  ['Chinese', '🥡'],
  ['Healthy Meals', '🥗'],
  ['Daily Tiffin', '🍱'],
];

const KITCHENS = [
  { id:'k1', name:'Sunita Ki Rasoi', chef:'Sunita Sharma', area:'Malviya Nagar', rating:4.8, ratings:126, min:90, max:220, mins:35, open:true, cuisines:['Rajasthani','Daily Tiffin'], about:'Dal baati, gatte ki sabzi and everyday thalis, made the Marwari way with fresh ghee and hand-ground spices.', image:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=80&auto=format&fit=crop' },
  { id:'k2', name:'Harpreet Home Foods', chef:'Harpreet Kaur', area:'Raja Park', rating:4.6, ratings:89, min:110, max:260, mins:40, open:true, cuisines:['Punjabi','North Indian'], about:'Slow-cooked rajma, chole and parathas with white butter, just like a Punjabi home kitchen.', image:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&q=80&auto=format&fit=crop' },
  { id:'k3', name:'Meena Ben Nu Rasodu', chef:'Meena Patel', area:'Vaishali Nagar', rating:4.7, ratings:64, min:80, max:200, mins:45, open:true, cuisines:['Gujarati','Healthy Meals'], about:'Light Gujarati meals: undhiyu, thepla, dal dhokli and comforting homemade flavors.', image:'https://images.unsplash.com/photo-1567337710282-00832b415979?w=900&q=80&auto=format&fit=crop' },
  { id:'k4', name:'Lakshmi Tiffins', chef:'Lakshmi Iyer', area:'Mansarovar', rating:4.9, ratings:152, min:70, max:180, mins:30, open:true, cuisines:['South Indian','Daily Tiffin'], about:'Batter ground at home every morning. Soft idlis, crisp dosas and wholesome South Indian meals.', image:'https://images.unsplash.com/photo-1630383249896-424e482df921?w=900&q=80&auto=format&fit=crop' },
  { id:'k5', name:'Farida Ka Dastarkhwan', chef:'Farida Khan', area:'C-Scheme', rating:4.5, ratings:48, min:130, max:300, mins:50, open:false, cuisines:['North Indian'], about:'Home-style biryani, korma and phulkas cooked with care and traditional family recipes.', image:'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=900&q=80&auto=format&fit=crop' },
  { id:'k6', name:'Green Dabba', chef:'Priya Jain', area:'Jagatpura', rating:4.4, ratings:37, min:100, max:240, mins:40, open:true, cuisines:['Healthy Meals','Chinese'], about:'Low-oil bowls and homemade Indo-Chinese made with fresh vegetables and balanced flavors.', image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=80&auto=format&fit=crop' },
];

const F = (id, kitchen, category, name, about, price, veg = true, special = false, image = '') => ({ id, kitchen, category, name, about, price, veg, special, image });
const FOODS = [
  F('f1','k1','Rajasthani','Dal Baati Churma','3 ghee baatis, panchmel dal, churma',220,true,true,'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80&auto=format&fit=crop'),
  F('f2','k1','Rajasthani','Gatte Ki Sabzi','Besan dumplings in curd gravy, 4 rotis',140,true,false,'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80&auto=format&fit=crop'),
  F('f3','k1','Daily Tiffin','Ghar Ki Thali','Dal, sabzi, 4 rotis, rice, salad',120,true,false,'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80&auto=format&fit=crop'),
  F('f4','k2','Punjabi','Rajma Chawal','Jammu rajma with jeera rice',130,true,true,'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80&auto=format&fit=crop'),
  F('f5','k2','Punjabi','Aloo Paratha (2)','With curd, pickle and white butter',110,true,false,'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800&q=80&auto=format&fit=crop'),
  F('f6','k2','North Indian','Chole Kulche','Amritsari chole, 2 kulche',140,true,false,'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80&auto=format&fit=crop'),
  F('f7','k3','Gujarati','Dal Dhokli','Wheat dhokli in sweet-sour toor dal',130,true,false,'https://images.unsplash.com/photo-1567337710282-00832b415979?w=800&q=80&auto=format&fit=crop'),
  F('f8','k3','Gujarati','Undhiyu Thali','Winter undhiyu, 4 puris, chaas',200,true,true,'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80&auto=format&fit=crop'),
  F('f9','k3','Healthy Meals','Methi Thepla (5)','With curd and chutney',80,true,false,'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80&auto=format&fit=crop'),
  F('f10','k4','South Indian','Masala Dosa','Sambar and two chutneys',110,true,false,'https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&q=80&auto=format&fit=crop'),
  F('f11','k4','South Indian','Idli Sambar (4)','Steamed to order',70,true,false,'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&q=80&auto=format&fit=crop'),
  F('f12','k4','Daily Tiffin','South Indian Meals','Rice, sambar, rasam, poriyal, curd',150,true,true,'https://images.unsplash.com/photo-1567337710282-00832b415979?w=800&q=80&auto=format&fit=crop'),
  F('f13','k5','North Indian','Chicken Biryani','Dum-cooked, with raita',240,false,false,'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80&auto=format&fit=crop'),
  F('f14','k5','North Indian','Mutton Korma','With 4 phulkas',300,false,false,'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&q=80&auto=format&fit=crop'),
  F('f15','k6','Healthy Meals','Millet Khichdi Bowl','Bajra, moong, vegetables',150,true,false,'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80&auto=format&fit=crop'),
  F('f16','k6','Chinese','Veg Hakka Noodles','Whole wheat noodles',140,true,false,'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800&q=80&auto=format&fit=crop'),
  F('f17','k6','Chinese','Chilli Chicken','Low-oil, homemade sauces',240,false,false,'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80&auto=format&fit=crop'),
];

const REVIEWS = [
  { name:'Rohit M.', stars:5, text:'Tastes exactly like home. The food was fresh, warm and packed with care. Ordering again.' },
  { name:'Ananya S.', stars:4, text:'Fresh and well packed, felt like a proper homemade meal. Delivery was slightly late but worth it.' },
  { name:'Priya K.', stars:5, text:'Loved the flavors and portion size. You can tell it was made in a real home kitchen.' },
];

const CUSTOMERS = [
  { name:'Rohit Meena', email:'rohit@example.com', blocked:false },
  { name:'Ananya Singh', email:'ananya@example.com', blocked:false },
  { name:'Kabir Verma', email:'kabir@example.com', blocked:true },
];

const ORDERS = [
  { id:'HT-261216-000001', customer:'Rohit Meena', kitchen:'Sunita Ki Rasoi', items:'1x Dal Baati Churma', amount:220, payment:'success', status:'delivered' },
  { id:'HT-261216-000002', customer:'Ananya Singh', kitchen:'Lakshmi Tiffins', items:'2x Masala Dosa', amount:220, payment:'pending', status:'preparing' },
];
