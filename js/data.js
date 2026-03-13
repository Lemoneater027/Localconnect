// ─── PRODUCE LISTINGS DATA ───
const listings = [
  { id:1, name:"Organic Turmeric", regional:"হালধি / Uikhur", category:"Spices", state:"Meghalaya", price:85, qty:150, unit:"kg", farmer:"Meena Khyriem", location:"Ri Bhoi", emoji:"🫚", image:"DriedRawTurmeric.webp", organic:true, bg:"linear-gradient(160deg,#fff8e8,#fce8c0)", badge:"organic" },
  { id:2, name:"Wild Ginger", regional:"আদা / Arlu", category:"Spices", state:"Mizoram", price:60, qty:200, unit:"kg", farmer:"Lalruata", location:"Aizawl", emoji:"🫚", image:"ginger.webp", organic:true, bg:"linear-gradient(160deg,#fff0e8,#fdd5b0)", badge:"organic" },
  { id:3, name:"King Chilli", regional:"ভূত জলকিয়া / Naga Mirchi", category:"Spices", state:"Nagaland", price:420, qty:30, unit:"kg", farmer:"Hemanta Ao", location:"Kohima", emoji:"🌶️", image:"kingchilli.webp", organic:true, bg:"linear-gradient(160deg,#ffe8e8,#ffc0b0)", badge:"organic" },
  { id:4, name:"Mustard Greens", regional:"সৰিয়হ শাক / Sawi", category:"Vegetables", state:"Assam", price:25, qty:500, unit:"kg", farmer:"Pari Devi", location:"Jorhat", emoji:"🥬", image:"mustard-greens-scaled-1_1.jpg", organic:false, bg:"linear-gradient(160deg,#f0ffe8,#d0f0b0)", badge:"new" },
  { id:5, name:"Bamboo Shoot", regional:"বাঁহৰ গাজ / Meiziem", category:"Vegetables", state:"Manipur", price:40, qty:300, unit:"kg", farmer:"Thoibi Devi", location:"Imphal", emoji:"🪴", image:"f-bamboo-shoot-500x500.webp", organic:false, bg:"linear-gradient(160deg,#e8ffe8,#b0e8c0)", badge:null },
  { id:6, name:"Cinnamon Bark", regional:"দালচেনি / Dal Chini", category:"Spices", state:"Meghalaya", price:280, qty:80, unit:"kg", farmer:"Banshan Nongrum", location:"Jaintia Hills", emoji:"🪵", organic:true, bg:"linear-gradient(160deg,#ffe8d0,#f0c8a0)", badge:"organic" },
  { id:7, name:"Black Rice", regional:"কলা চাউল / Chakhao", category:"Grains", state:"Manipur", price:120, qty:400, unit:"kg", farmer:"Ibohal Singh", location:"Bishnupur", emoji:"🍚", organic:true, bg:"linear-gradient(160deg,#e8e0f0,#c8b8e0)", badge:"organic" },
  { id:8, name:"Passion Fruit", regional:"প্যাশন ফল / Hrangchir", category:"Fruits", state:"Mizoram", price:90, qty:100, unit:"kg", farmer:"Malsawmi", location:"Lunglei", emoji:"🥭", organic:true, bg:"linear-gradient(160deg,#ffe8f0,#ffd0e8)", badge:"new" },
];

// ─── FARMERS DATA ───
const farmers = [
  { name:"Meena Khyriem", location:"Ri Bhoi, Meghalaya", emoji:"👩‍🌾", produces:["Turmeric","Ginger"], rating:"⭐ 4.9 (38)" },
  { name:"Lalruata", location:"Aizawl, Mizoram", emoji:"👨‍🌾", produces:["Ginger","Herbs"], rating:"⭐ 4.7 (21)" },
  { name:"Hemanta Ao", location:"Kohima, Nagaland", emoji:"👨‍🌾", produces:["King Chilli"], rating:"⭐ 5.0 (12)" },
  { name:"Thoibi Devi", location:"Imphal, Manipur", emoji:"👩‍🌾", produces:["Bamboo Shoot","Rice"], rating:"⭐ 4.8 (29)" },
  { name:"Banshan Nongrum", location:"Jaintia Hills, Meghalaya", emoji:"👨‍🌾", produces:["Cinnamon","Turmeric"], rating:"⭐ 4.6 (17)" },
  { name:"Malsawmi", location:"Lunglei, Mizoram", emoji:"👩‍🌾", produces:["Passion Fruit","Herbs"], rating:"⭐ 4.9 (8)" },
];
