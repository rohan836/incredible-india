import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve('.');
const catalog = vm.runInNewContext(fs.readFileSync('assets/catalog.js', 'utf8') + '\nDATA');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const REGION_QUERIES = {
  0: [
    { id: 'hero', slot: 'landscape', wiki: 'Araku Valley', fallbackSearch: 'Araku Valley Andhra Pradesh', alt: 'Lush green hills of Araku Valley in Andhra Pradesh' },
    { id: 'attire', slot: 'attire', wiki: 'Kalamkari', fallbackSearch: 'Kalamkari textile Andhra Pradesh', alt: 'Traditional hand-painted Kalamkari textile work from Andhra Pradesh' },
    { id: 'culture', slot: 'dance', wiki: 'Kuchipudi', fallbackSearch: 'Kuchipudi dance performance', alt: 'Classical Kuchipudi dance performance from Andhra Pradesh' },
    { id: 'landmark', slot: 'landmark', wiki: 'Venkateswara Temple, Tirumala', fallbackSearch: 'Tirumala Venkateswara Temple', alt: 'Sacred gopuram architecture at Tirumala in Andhra Pradesh' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Veerabhadra Temple, Lepakshi', fallbackSearch: 'Lepakshi Nandi', alt: 'Stone Nandi sculpture and temple pillars at Lepakshi' },
    { id: 'food', slot: 'food', wiki: 'Pulihora', fallbackSearch: 'Pulihora tamarind rice', alt: 'Pulihora, tangy spiced rice dish from Andhra Pradesh' }
  ],
  1: [
    { id: 'hero', slot: 'landscape', wiki: 'Tawang', fallbackSearch: 'Tawang Arunachal Pradesh', alt: 'Misty Himalayan valleys around Tawang in Arunachal Pradesh' },
    { id: 'attire', slot: 'attire', wiki: 'Apatani people', fallbackSearch: 'Arunachal Pradesh weaving', alt: 'Traditional handwoven dress and patterns of Arunachal Pradesh' },
    { id: 'culture', slot: 'dance', wiki: 'Losar', fallbackSearch: 'Tawang monastery festival', alt: 'Traditional ceremonial dance and monastery heritage in Arunachal Pradesh' },
    { id: 'landmark', slot: 'landmark', wiki: 'Tawang Monastery', fallbackSearch: 'Tawang Monastery', alt: 'Tawang Monastery perched above the Himalayan valley' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Ziro, India', fallbackSearch: 'Ziro Valley Arunachal Pradesh', alt: 'Terraced green fields of Ziro Valley' },
    { id: 'food', slot: 'food', wiki: 'Thukpa', fallbackSearch: 'Thukpa noodle soup', alt: 'Warm Himalayan Thukpa noodle soup' }
  ],
  2: [
    { id: 'hero', slot: 'landscape', wiki: 'Brahmaputra River', fallbackSearch: 'Assam tea garden', alt: 'Tea gardens and river plains of Assam' },
    { id: 'attire', slot: 'attire', wiki: 'Mekhela chador', fallbackSearch: 'Mekhela chador', alt: 'Traditional Assamese Mekhela Chador woven attire' },
    { id: 'culture', slot: 'dance', wiki: 'Bihu dance', fallbackSearch: 'Bihu dance Assam', alt: 'Joyful Bihu dance performance with traditional drums' },
    { id: 'craft', slot: 'craft', wiki: 'Gamosa', fallbackSearch: 'Assamese Gamosa', alt: 'Traditional red-and-white woven Assamese Gamosa' },
    { id: 'landmark', slot: 'landmark', wiki: 'Kaziranga National Park', fallbackSearch: 'Kaziranga rhinoceros', alt: 'One-horned rhinoceros in the grasslands of Kaziranga' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Majuli', fallbackSearch: 'Majuli river island', alt: 'Serene wetlands and satras of Majuli river island' },
    { id: 'food', slot: 'food', wiki: 'Assam tea', fallbackSearch: 'Assam Pitha', alt: 'Golden Assam tea and traditional regional delicacies' }
  ],
  3: [
    { id: 'hero', slot: 'landscape', wiki: 'Nalanda mahavihara', fallbackSearch: 'Nalanda ruins Bihar', alt: 'Ancient brick university ruins of Nalanda in Bihar' },
    { id: 'attire', slot: 'attire', wiki: 'Chhath', fallbackSearch: 'Chhath Puja Bihar', alt: 'Devotees in traditional sarees celebrating Chhath Puja on the riverbanks' },
    { id: 'culture', slot: 'dance', wiki: 'Madhubani art', fallbackSearch: 'Madhubani painting', alt: 'Intricate hand-drawn Madhubani folk painting from Mithila' },
    { id: 'landmark', slot: 'landmark', wiki: 'Mahabodhi Temple', fallbackSearch: 'Mahabodhi Temple Bodh Gaya', alt: 'Mahabodhi Temple at Bodh Gaya, UNESCO World Heritage Site' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Rajgir', fallbackSearch: 'Vishwa Shanti Stupa Rajgir', alt: 'Hilltop heritage monument at Rajgir in Bihar' },
    { id: 'food', slot: 'food', wiki: 'Litti (cuisine)', fallbackSearch: 'Litti chokha', alt: 'Traditional Litti Chokha served with roasted spiced accompaniments' }
  ],
  4: [
    { id: 'hero', slot: 'landscape', wiki: 'Chitrakote Falls', fallbackSearch: 'Chitrakote Falls Bastar', alt: 'Broad horseshoe cascade of Chitrakote Falls in Bastar' },
    { id: 'attire', slot: 'attire', wiki: 'Bastar Dussehra', fallbackSearch: 'Bastar Dussehra', alt: 'Community celebration and traditional dress during Bastar Dussehra' },
    { id: 'culture', slot: 'dance', wiki: 'Dhokra', fallbackSearch: 'Dhokra craft', alt: 'Handcrafted Dhokra bell-metal sculpture using lost-wax casting' },
    { id: 'landmark', slot: 'landmark', wiki: 'Sirpur, Chhattisgarh', fallbackSearch: 'Laxman Temple Sirpur', alt: 'Ancient red-brick Laxman Temple at Sirpur in Chhattisgarh' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Kanger Ghati National Park', fallbackSearch: 'Tirathgarh Falls', alt: 'Forested canyon and waterfall inside Kanger Valley' },
    { id: 'food', slot: 'food', wiki: 'Chila (food)', fallbackSearch: 'Chhattisgarh Chila', alt: 'Golden rice-flour Chila flatbread from Chhattisgarh' }
  ],
  5: [
    { id: 'hero', slot: 'landscape', wiki: 'Goa', fallbackSearch: 'Goa beach palms', alt: 'Palm-fringed coastline and estuary of Goa' },
    { id: 'attire', slot: 'attire', wiki: 'Kunbi', fallbackSearch: 'Goa Kunbi saree', alt: 'Traditional checkered Kunbi saree attire of Goa' },
    { id: 'culture', slot: 'dance', wiki: 'Fugdi', fallbackSearch: 'Fugdi dance Goa', alt: 'Women performing rhythmic Fugdi folk dance in Goa' },
    { id: 'landmark', slot: 'landmark', wiki: 'Basilica of Bom Jesus', fallbackSearch: 'Basilica of Bom Jesus', alt: 'Historic laterite facade of the Basilica of Bom Jesus in Old Goa' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Dudhsagar Falls', fallbackSearch: 'Dudhsagar Falls', alt: 'Four-tiered white cascade of Dudhsagar Falls in the Western Ghats' },
    { id: 'food', slot: 'food', wiki: 'Bebinca', fallbackSearch: 'Bebinca Goa', alt: 'Traditional multi-layered Goan Bebinca sweet' }
  ],
  6: [
    { id: 'hero', slot: 'landscape', wiki: 'Rann of Kutch', fallbackSearch: 'Rann of Kutch', alt: 'Vast white salt desert of the Rann of Kutch under golden sky' },
    { id: 'attire', slot: 'attire', wiki: 'Bandhani', fallbackSearch: 'Bandhani Gujarat', alt: 'Vibrant tie-dye Bandhani textile and embroidered Chaniya Choli' },
    { id: 'culture', slot: 'dance', wiki: 'Garba (dance)', fallbackSearch: 'Garba Navratri', alt: 'Swirling colourful circle of Garba dancers during Navratri' },
    { id: 'craft', slot: 'craft', wiki: 'Patola', fallbackSearch: 'Patola silk sari', alt: 'Double-ikat Patan Patola silk weaving craft' },
    { id: 'landmark', slot: 'landmark', wiki: 'Rani ki Vav', fallbackSearch: 'Rani ki Vav', alt: 'Intricately sculpted subterranean stepwell Rani ki Vav at Patan' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Gir National Park', fallbackSearch: 'Asiatic lion Gir', alt: 'Asiatic lion in the dry deciduous forest of Gir' },
    { id: 'food', slot: 'food', wiki: 'Dhokla', fallbackSearch: 'Khaman Dhokla', alt: 'Steamed golden Khaman Dhokla garnished with mustard seeds and coriander' }
  ],
  7: [
    { id: 'hero', slot: 'landscape', wiki: 'Pinjore Gardens', fallbackSearch: 'Pinjore Gardens', alt: 'Terraced heritage gardens of Pinjore in Haryana' },
    { id: 'attire', slot: 'attire', wiki: 'Haryanvi culture', fallbackSearch: 'Haryana folk dance', alt: 'Traditional Haryanvi odhni, ghagra and folk attire' },
    { id: 'culture', slot: 'dance', wiki: 'Phag dance', fallbackSearch: 'Haryana folk music', alt: 'Traditional Haryanvi folk dance and rhythmic percussion' },
    { id: 'landmark', slot: 'landmark', wiki: 'Brahma Sarovar', fallbackSearch: 'Brahma Sarovar', alt: 'Sacred reflection waters of Brahma Sarovar at Kurukshetra' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Sultanpur National Park', fallbackSearch: 'Sultanpur National Park', alt: 'Migratory waterbirds in Sultanpur National Park, Haryana' },
    { id: 'food', slot: 'food', wiki: 'Bajra', fallbackSearch: 'Bajra roti', alt: 'Wholesome millet Bajra roti traditional meal' }
  ],
  8: [
    { id: 'hero', slot: 'landscape', wiki: 'Shimla', fallbackSearch: 'Shimla Himachal', alt: 'Deodar forests and snow-dusted Himalayan ridges of Himachal Pradesh' },
    { id: 'attire', slot: 'attire', wiki: 'Himachali cap', fallbackSearch: 'Himachali cap', alt: 'Traditional patterned Himachali cap and warm woollen shawl' },
    { id: 'culture', slot: 'dance', wiki: 'Nati (dance)', fallbackSearch: 'Kullu Nati dance', alt: 'Dancers in vibrant woollen attire performing the traditional Nati circle dance' },
    { id: 'craft', slot: 'craft', wiki: 'Kullu shawl', fallbackSearch: 'Kullu shawl', alt: 'Handwoven Kullu woollen shawl with geometric borders' },
    { id: 'landmark', slot: 'landmark', wiki: 'Great Himalayan National Park', fallbackSearch: 'Great Himalayan National Park', alt: 'Alpine meadows and glacial valleys of the Great Himalayan National Park' },
    { id: 'food', slot: 'food', wiki: 'Siddu (bread)', fallbackSearch: 'Himachali Siddu', alt: 'Traditional steamed Himachali Siddu bread' }
  ],
  9: [
    { id: 'hero', slot: 'landscape', wiki: 'Hundru Falls', fallbackSearch: 'Hundru Falls', alt: 'Subarnarekha river plunging down rocky cliffs at Hundru Falls' },
    { id: 'attire', slot: 'attire', wiki: 'Sarhul', fallbackSearch: 'Sarhul Jharkhand', alt: 'Traditional festive attire during Sarhul spring celebrations' },
    { id: 'culture', slot: 'dance', wiki: 'Chhau dance', fallbackSearch: 'Seraikela Chhau', alt: 'Expressive Seraikela Chhau dance and Sohrai mural heritage' },
    { id: 'craft', slot: 'craft', wiki: 'Sohrai', fallbackSearch: 'Sohrai painting', alt: 'Earthy natural-pigment Sohrai wall painting from Hazaribagh' },
    { id: 'landmark', slot: 'landmark', wiki: 'Betla National Park', fallbackSearch: 'Betla National Park', alt: 'Sal forests and wildlife habitat of Betla National Park' },
    { id: 'food', slot: 'food', wiki: 'Dhuska', fallbackSearch: 'Dhuska Jharkhand', alt: 'Golden fried Dhuska rice-lentil pancakes from Jharkhand' }
  ],
  10: [
    { id: 'hero', slot: 'landscape', wiki: 'Hampi', fallbackSearch: 'Hampi Karnataka', alt: 'Tungabhadra river valley and granite monuments of Hampi' },
    { id: 'attire', slot: 'attire', wiki: 'Mysore silk', fallbackSearch: 'Mysore silk saree', alt: 'Lustrous handwoven Mysore silk saree with pure zari border' },
    { id: 'culture', slot: 'dance', wiki: 'Yakshagana', fallbackSearch: 'Yakshagana', alt: 'Dramatic traditional Yakshagana theatre performance in ornate headgear' },
    { id: 'landmark', slot: 'landmark', wiki: 'Mysore Palace', fallbackSearch: 'Mysore Palace', alt: 'Grand illuminated domes and arches of Mysore Palace' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Jog Falls', fallbackSearch: 'Jog Falls', alt: 'Majestic plunge of Jog Falls in the Western Ghats' },
    { id: 'food', slot: 'food', wiki: 'Mysore pak', fallbackSearch: 'Mysore pak', alt: 'Golden Mysore Pak and traditional Karnataka festive delicacies' }
  ],
  11: [
    { id: 'hero', slot: 'landscape', wiki: 'Kerala backwaters', fallbackSearch: 'Kerala backwaters', alt: 'Calm coconut-lined Kerala backwaters in Alappuzha' },
    { id: 'attire', slot: 'attire', wiki: 'Kasavu', fallbackSearch: 'Kerala Kasavu saree', alt: 'Ivory cotton-and-gold Kasavu saree and traditional mundu' },
    { id: 'culture', slot: 'dance', wiki: 'Kathakali', fallbackSearch: 'Kathakali', alt: 'Classical Kathakali storytelling performance with painted facial makeup' },
    { id: 'landmark', slot: 'landmark', wiki: 'Munnar', fallbackSearch: 'Munnar tea gardens', alt: 'Rolling emerald tea estates across the hills of Munnar' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Fort Kochi', fallbackSearch: 'Chinese fishing nets Kochi', alt: 'Historic cantilevered fishing nets along the Fort Kochi shoreline' },
    { id: 'food', slot: 'food', wiki: 'Sadya', fallbackSearch: 'Onam Sadya', alt: 'Traditional Onam Sadya feast served on a fresh banana leaf' }
  ],
  12: [
    { id: 'hero', slot: 'landscape', wiki: 'Narmada River', fallbackSearch: 'Bhedaghat Marble Rocks', alt: 'Marble cliffs rising above the Narmada River at Bhedaghat' },
    { id: 'attire', slot: 'attire', wiki: 'Chanderi sari', fallbackSearch: 'Chanderi sari', alt: 'Fine handwoven Chanderi and Maheshwari saree craftsmanship' },
    { id: 'culture', slot: 'dance', wiki: 'Gond art', fallbackSearch: 'Gond painting', alt: 'Dot-and-line Gond folk painting celebrating forests and wildlife' },
    { id: 'landmark', slot: 'landmark', wiki: 'Sanchi', fallbackSearch: 'Great Stupa Sanchi', alt: 'Ancient stone gateways of the Great Stupa at Sanchi' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Khajuraho Group of Monuments', fallbackSearch: 'Khajuraho temple', alt: 'Sandstone shikharas of the Khajuraho temple complex' },
    { id: 'food', slot: 'food', wiki: 'Poha (dish)', fallbackSearch: 'Indori Poha', alt: 'Spiced flattened-rice Poha garnished with pomegranate and sev' }
  ],
  14: [
    { id: 'hero', slot: 'landscape', wiki: 'Loktak Lake', fallbackSearch: 'Loktak Lake', alt: 'Floating green phumdis on shimmering Loktak Lake in Manipur' },
    { id: 'attire', slot: 'attire', wiki: 'Phanek', fallbackSearch: 'Manipuri Phanek', alt: 'Handwoven Manipuri Phanek wrap and translucent Innaphi shawl' },
    { id: 'culture', slot: 'dance', wiki: 'Manipuri Raas Leela', fallbackSearch: 'Manipuri dance Ras Leela', alt: 'Graceful Manipuri classical dance in cylindrical embroidered skirts' },
    { id: 'landmark', slot: 'landmark', wiki: 'Kangla Fort', fallbackSearch: 'Kangla Fort Imphal', alt: 'Historic Kangla Fort sacred heritage grounds in Imphal' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Keibul Lamjao National Park', fallbackSearch: 'Sangai deer Manipur', alt: 'Floating wetland habitat of the rare Sangai brow-antlered deer' },
    { id: 'food', slot: 'food', wiki: 'Eromba', fallbackSearch: 'Eromba Manipur', alt: 'Traditional Manipuri vegetable and herb delicacy Eromba' }
  ],
  15: [
    { id: 'hero', slot: 'landscape', wiki: 'Nohkalikai Falls', fallbackSearch: 'Nohkalikai Falls', alt: 'Dramatic plunge of Nohkalikai Falls framed by misty Khasi hills' },
    { id: 'attire', slot: 'attire', wiki: 'Khasi people', fallbackSearch: 'Khasi attire Meghalaya', alt: 'Traditional Khasi Jainsem and Jymphong woven attire' },
    { id: 'culture', slot: 'dance', wiki: 'Wangala', fallbackSearch: 'Wangala Meghalaya', alt: 'Garo community Wangala harvest celebration with long drums' },
    { id: 'landmark', slot: 'landmark', wiki: 'Living root bridge', fallbackSearch: 'Living root bridge Meghalaya', alt: 'Centuries-old living root bridge woven from rubber fig trees' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Umiam Lake', fallbackSearch: 'Umiam Lake Shillong', alt: 'Pine-bordered waters of Umiam Lake near Shillong' },
    { id: 'food', slot: 'food', wiki: 'Jadoh', fallbackSearch: 'Jadoh Meghalaya', alt: 'Aromatic Khasi red rice dish Jadoh' }
  ],
  16: [
    { id: 'hero', slot: 'landscape', wiki: 'Phawngpui', fallbackSearch: 'Aizawl Mizoram hills', alt: 'Steep emerald ridges and cloud valleys of Mizoram' },
    { id: 'attire', slot: 'attire', wiki: 'Puanchei', fallbackSearch: 'Mizo Puanchei', alt: 'Vibrant striped handwoven Mizo Puanchei ceremonial attire' },
    { id: 'culture', slot: 'dance', wiki: 'Cheraw dance', fallbackSearch: 'Cheraw dance Mizoram', alt: 'Precision and rhythm of the Mizo Cheraw bamboo dance' },
    { id: 'landmark', slot: 'landmark', wiki: 'Vantawng Falls', fallbackSearch: 'Vantawng Falls', alt: 'Tall silver ribbon of Vantawng Falls amid dense bamboo forests' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Reiek', fallbackSearch: 'Reiek Mizoram', alt: 'Scenic mountain crest of Reiek overlooking misty valleys' },
    { id: 'food', slot: 'food', wiki: 'Mizo cuisine', fallbackSearch: 'Mizo food', alt: 'Traditional wholesome Mizo bamboo-shoot and herb stew' }
  ],
  17: [
    { id: 'hero', slot: 'landscape', wiki: 'Dzukou Valley', fallbackSearch: 'Dzukou Valley', alt: 'Rolling bamboo meadows of Dzukou Valley in Nagaland' },
    { id: 'attire', slot: 'attire', wiki: 'Naga shawl', fallbackSearch: 'Naga shawl', alt: 'Distinctive handwoven Naga shawls with symbolic geometric stripes' },
    { id: 'culture', slot: 'dance', wiki: 'Hornbill Festival', fallbackSearch: 'Hornbill Festival', alt: 'Community folk dances and log drums at the Hornbill Festival' },
    { id: 'landmark', slot: 'landmark', wiki: 'Kisama Heritage Village', fallbackSearch: 'Kisama Heritage Village', alt: 'Traditional morung architecture at Kisama Heritage Village' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Kohima War Cemetery', fallbackSearch: 'Kohima War Cemetery', alt: 'Peaceful terraced memorial grounds of Kohima War Cemetery' },
    { id: 'food', slot: 'food', wiki: 'Bamboo shoot', fallbackSearch: 'Bamboo shoot food', alt: 'Traditional Nagaland rice and bamboo-shoot culinary preparation' }
  ],
  18: [
    { id: 'hero', slot: 'landscape', wiki: 'Chilika Lake', fallbackSearch: 'Chilika Lake', alt: 'Golden sunrise over the brackish lagoon of Chilika Lake' },
    { id: 'attire', slot: 'attire', wiki: 'Sambalpuri sari', fallbackSearch: 'Sambalpuri sari', alt: 'Handwoven Sambalpuri ikat saree with traditional shell and wheel motifs' },
    { id: 'culture', slot: 'dance', wiki: 'Odissi', fallbackSearch: 'Odissi dance', alt: 'Sculptural grace of classical Odissi dance' },
    { id: 'craft', slot: 'craft', wiki: 'Pattachitra', fallbackSearch: 'Pattachitra', alt: 'Fine natural-pigment Pattachitra folk painting from Raghurajpur' },
    { id: 'landmark', slot: 'landmark', wiki: 'Konark Sun Temple', fallbackSearch: 'Konark Sun Temple', alt: 'Carved stone chariot wheel of the 13th-century Konark Sun Temple' },
    { id: 'food', slot: 'food', wiki: 'Chhena poda', fallbackSearch: 'Chhena poda', alt: 'Caramelized baked cheese sweet Chhena Poda from Odisha' }
  ],
  19: [
    { id: 'hero', slot: 'landscape', wiki: 'Punjab, India', fallbackSearch: 'Mustard fields Punjab', alt: 'Golden mustard fields across the fertile plains of Punjab' },
    { id: 'attire', slot: 'attire', wiki: 'Phulkari', fallbackSearch: 'Phulkari', alt: 'Radiant hand-stitched Phulkari floral embroidery on a dupatta' },
    { id: 'culture', slot: 'dance', wiki: 'Bhangra (dance)', fallbackSearch: 'Bhangra dance', alt: 'Energetic Bhangra folk dance accompanied by dhol rhythm' },
    { id: 'landmark', slot: 'landmark', wiki: 'Golden Temple', fallbackSearch: 'Golden Temple Amritsar', alt: 'Golden Temple reflecting in the serene Amrit Sarovar at Amritsar' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Jallianwala Bagh', fallbackSearch: 'Jallianwala Bagh', alt: 'Historic memorial garden of Jallianwala Bagh in Amritsar' },
    { id: 'food', slot: 'food', wiki: 'Sarson ka saag', fallbackSearch: 'Sarson ka saag', alt: 'Traditional Sarson da Saag and Makki di Roti with churned butter' }
  ],
  20: [
    { id: 'hero', slot: 'landscape', wiki: 'Thar Desert', fallbackSearch: 'Thar Desert Jaisalmer', alt: 'Golden sand dunes of the Thar Desert at dusk' },
    { id: 'attire', slot: 'attire', wiki: 'Rajasthani people', fallbackSearch: 'Rajasthani attire turban', alt: 'Vibrant Bandhani odhni, embroidered ghagra and colourful safa turban' },
    { id: 'culture', slot: 'dance', wiki: 'Ghoomar', fallbackSearch: 'Kalbelia dance Rajasthan', alt: 'Graceful swirling skirts of traditional Rajasthani folk dance' },
    { id: 'craft', slot: 'craft', wiki: 'Blue pottery of Jaipur', fallbackSearch: 'Jaipur blue pottery', alt: 'Cobalt-and-turquoise hand-painted Jaipur blue pottery' },
    { id: 'landmark', slot: 'landmark', wiki: 'Amber Fort', fallbackSearch: 'Amber Fort Jaipur', alt: 'Honey-gold sandstone ramparts of Amer Fort overlooking Maota Lake' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Jaisalmer Fort', fallbackSearch: 'Jaisalmer Fort', alt: 'Living sandstone citadel of Jaisalmer Fort rising from the desert' },
    { id: 'food', slot: 'food', wiki: 'Dal baati', fallbackSearch: 'Dal baati churma', alt: 'Traditional Rajasthani Dal Baati Churma platter' }
  ],
  21: [
    { id: 'hero', slot: 'landscape', wiki: 'Kangchenjunga', fallbackSearch: 'Kangchenjunga Sikkim', alt: 'Snow-crowned peaks of Mount Kangchenjunga glowing above Sikkim' },
    { id: 'attire', slot: 'attire', wiki: 'Bakhu', fallbackSearch: 'Bhutia Sikkim attire', alt: 'Traditional Sikkimese Bakhu robe and handwoven striped apron' },
    { id: 'culture', slot: 'dance', wiki: 'Cham dance', fallbackSearch: 'Cham dance Sikkim', alt: 'Sacred Himalayan masked Cham dance and monastery prayer horns' },
    { id: 'landmark', slot: 'landmark', wiki: 'Rumtek Monastery', fallbackSearch: 'Rumtek Monastery', alt: 'Golden roof and courtyards of historic Rumtek Monastery' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Tsomgo Lake', fallbackSearch: 'Tsomgo Lake', alt: 'High-altitude glacial waters of Tsomgo Lake' },
    { id: 'food', slot: 'food', wiki: 'Momo (food)', fallbackSearch: 'Momos', alt: 'Steamed Himalayan momos served with fiery tomato-chilli chutney' }
  ],
  22: [
    { id: 'hero', slot: 'landscape', wiki: 'Marina Beach', fallbackSearch: 'Nilgiris Tamil Nadu', alt: 'Misty Nilgiri hills and temple towns of Tamil Nadu' },
    { id: 'attire', slot: 'attire', wiki: 'Kanchipuram silk sari', fallbackSearch: 'Kanchipuram silk sari', alt: 'Richly woven Kanjeevaram silk saree with traditional temple borders' },
    { id: 'culture', slot: 'dance', wiki: 'Bharatanatyam', fallbackSearch: 'Bharatanatyam', alt: 'Classical Bharatanatyam dancer expressing rhythm and storytelling' },
    { id: 'craft', slot: 'craft', wiki: 'Kolam', fallbackSearch: 'Kolam Tamil Nadu', alt: 'Symmetrical hand-drawn Kolam floor pattern outside a home' },
    { id: 'landmark', slot: 'landmark', wiki: 'Brihadisvara Temple', fallbackSearch: 'Brihadisvara Temple', alt: 'Granite vimana of the Chola-era Brihadisvara Temple at Thanjavur' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Meenakshi Temple', fallbackSearch: 'Meenakshi Temple Madurai', alt: 'Sculpted colourful gopurams of Meenakshi Temple in Madurai' },
    { id: 'food', slot: 'food', wiki: 'Idli', fallbackSearch: 'Idli sambar', alt: 'Steamed Idli, crisp Dosa and aromatic South Indian filter coffee' }
  ],
  23: [
    { id: 'hero', slot: 'landscape', wiki: 'Golconda', fallbackSearch: 'Golconda Fort', alt: 'Granite citadel and acoustics pavilions of Golconda Fort' },
    { id: 'attire', slot: 'attire', wiki: 'Pochampally sari', fallbackSearch: 'Pochampally sari', alt: 'Geometric Pochampally Ikat silk-and-cotton weave from Telangana' },
    { id: 'culture', slot: 'dance', wiki: 'Bathukamma', fallbackSearch: 'Bathukamma', alt: 'Concentric floral Bathukamma stacks celebrating nature and community' },
    { id: 'landmark', slot: 'landmark', wiki: 'Charminar', fallbackSearch: 'Charminar', alt: 'Four iconic minarets and arches of Charminar in Hyderabad' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Ramappa Temple', fallbackSearch: 'Ramappa Temple', alt: 'UNESCO World Heritage Kakatiya-era Ramappa Temple crafted with floating bricks' },
    { id: 'food', slot: 'food', wiki: 'Hyderabadi biryani', fallbackSearch: 'Hyderabadi biryani', alt: 'Fragrant layered Hyderabadi Biryani slow-cooked with saffron and spices' }
  ],
  24: [
    { id: 'hero', slot: 'landscape', wiki: 'Neermahal', fallbackSearch: 'Neermahal Tripura', alt: 'White lake palace of Neermahal shimmering in Rudrasagar Lake' },
    { id: 'attire', slot: 'attire', wiki: 'Risa (cloth)', fallbackSearch: 'Tripura Rignai Risa', alt: 'Handwoven Tripura Rignai wrap and colourful Risa breastcloth' },
    { id: 'culture', slot: 'dance', wiki: 'Hojagiri', fallbackSearch: 'Hojagiri dance', alt: 'Graceful balancing Hojagiri folk dance of the Reang community' },
    { id: 'landmark', slot: 'landmark', wiki: 'Unakoti', fallbackSearch: 'Unakoti Tripura', alt: 'Ancient colossal hillside rock-cut bas-reliefs at Unakoti' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Ujjayanta Palace', fallbackSearch: 'Ujjayanta Palace', alt: 'Neoclassical domes and reflecting gardens of Ujjayanta Palace' },
    { id: 'food', slot: 'food', wiki: 'Tripuri cuisine', fallbackSearch: 'Bamboo shoot dish', alt: 'Traditional bamboo-shoot and herb dishes of Tripura' }
  ],
  25: [
    { id: 'hero', slot: 'landscape', wiki: 'Varanasi', fallbackSearch: 'Varanasi Ghats', alt: 'Morning light over the historic stone ghats of Varanasi along the Ganga' },
    { id: 'attire', slot: 'attire', wiki: 'Banarasi sari', fallbackSearch: 'Banarasi sari', alt: 'Gold-brocaded Banarasi silk saree and delicate Chikankari embroidery' },
    { id: 'culture', slot: 'dance', wiki: 'Kathak', fallbackSearch: 'Kathak', alt: 'Expressive spins and footwork of classical Kathak dance' },
    { id: 'craft', slot: 'craft', wiki: 'Chikankari', fallbackSearch: 'Chikankari Lucknow', alt: 'Delicate white-on-pastel shadow-work Chikankari needlecraft from Lucknow' },
    { id: 'landmark', slot: 'landmark', wiki: 'Taj Mahal', fallbackSearch: 'Taj Mahal', alt: 'White marble dome and gardens of the Taj Mahal in Agra' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Sarnath', fallbackSearch: 'Dhamek Stupa Sarnath', alt: 'Ancient Dhamek Stupa at Sarnath near Varanasi' },
    { id: 'food', slot: 'food', wiki: 'Agra ka petha', fallbackSearch: 'Petha sweet', alt: 'Translucent ash-gourd Agra Petha and traditional festive sweets' }
  ],
  26: [
    { id: 'hero', slot: 'landscape', wiki: 'Valley of Flowers National Park', fallbackSearch: 'Valley of Flowers Uttarakhand', alt: 'Alpine wildflower meadows nestled in the Garhwal Himalayas' },
    { id: 'attire', slot: 'attire', wiki: 'Kumaoni people', fallbackSearch: 'Uttarakhand Pichora', alt: 'Traditional saffron-and-crimson dotted Pichora and hill ornaments' },
    { id: 'culture', slot: 'dance', wiki: 'Aipan', fallbackSearch: 'Aipan Uttarakhand', alt: 'Sacred white rice-paste Aipan geometric art on terracotta background' },
    { id: 'landmark', slot: 'landmark', wiki: 'Kedarnath Temple', fallbackSearch: 'Kedarnath Temple', alt: 'Stone Kedarnath shrine set against snow-clad Himalayan peaks' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Nainital Lake', fallbackSearch: 'Nainital Lake', alt: 'Emerald mountain waters of Nainital Lake in Kumaon' },
    { id: 'food', slot: 'food', wiki: 'Bal Mithai', fallbackSearch: 'Bal Mithai', alt: 'Roasted khoya Bal Mithai coated in crisp white sugar pearls' }
  ],
  27: [
    { id: 'hero', slot: 'landscape', wiki: 'Sundarbans', fallbackSearch: 'Sundarbans', alt: 'Tidal mangrove waterways of the Sundarbans delta in West Bengal' },
    { id: 'attire', slot: 'attire', wiki: 'Baluchari sari', fallbackSearch: 'Baluchari sari', alt: 'Handwoven Bengali Tant and Baluchari silk saree with narrative borders' },
    { id: 'culture', slot: 'dance', wiki: 'Durga Puja', fallbackSearch: 'Durga Puja Kolkata', alt: 'Festive Durga Puja celebrations with traditional dhak drummers' },
    { id: 'craft', slot: 'craft', wiki: 'Kantha', fallbackSearch: 'Kantha embroidery', alt: 'Layered running-stitch Kantha textile storytelling from Bengal' },
    { id: 'landmark', slot: 'landmark', wiki: 'Victoria Memorial, Kolkata', fallbackSearch: 'Victoria Memorial Kolkata', alt: 'Darjeeling Himalayan tea hills and Kolkata architectural heritage' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Bishnupur, Bankura', fallbackSearch: 'Rasmancha Bishnupur', alt: 'Finely carved terracotta temple architecture of Bishnupur' },
    { id: 'food', slot: 'food', wiki: 'Mishti doi', fallbackSearch: 'Mishti doi', alt: 'Earthenware pot of caramelized Bengali Mishti Doi and Sandesh' }
  ],
  28: [
    { id: 'hero', slot: 'landscape', wiki: 'Havelock Island', fallbackSearch: 'Radhanagar Beach Andaman', alt: 'Turquoise coral waters and rainforest shores of Swaraj Dweep' },
    { id: 'attire', slot: 'attire', wiki: 'Andaman and Nicobar Islands', fallbackSearch: 'Andaman Islands coconut', alt: 'Island coastal heritage and shell-and-coconut craft traditions' },
    { id: 'landmark', slot: 'landmark', wiki: 'Cellular Jail', fallbackSearch: 'Cellular Jail', alt: 'Historic brick wings of the Cellular Jail national memorial' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Baratang Island', fallbackSearch: 'Baratang Andaman', alt: 'Mangrove creeks and limestone formations of Baratang' },
    { id: 'food', slot: 'food', wiki: 'Coconut', fallbackSearch: 'Fish curry coconut', alt: 'Fresh coastal coconut and seafood culinary heritage' }
  ],
  29: [
    { id: 'hero', slot: 'landscape', wiki: 'Sukhna Lake', fallbackSearch: 'Sukhna Lake Chandigarh', alt: 'Calm morning reflection across Sukhna Lake against the Shivalik foothills' },
    { id: 'attire', slot: 'attire', wiki: 'Salwar kameez', fallbackSearch: 'Salwar kameez', alt: 'Colourful Phulkari-inspired attire and modern Punjabi heritage' },
    { id: 'culture', slot: 'dance', wiki: 'Rock Garden of Chandigarh', fallbackSearch: 'Rock Garden Chandigarh', alt: 'Sculptures crafted from recycled ceramics and stones at Nek Chand Rock Garden' },
    { id: 'landmark', slot: 'landmark', wiki: 'Chandigarh Capitol Complex', fallbackSearch: 'Open Hand Monument Chandigarh', alt: 'The Open Hand Monument at Chandigarh Capitol Complex, UNESCO World Heritage Site' },
    { id: 'food', slot: 'food', wiki: 'Chole bhature', fallbackSearch: 'Chole bhature', alt: 'Hot spiced Chole Bhature and chilled lassi' }
  ],
  30: [
    { id: 'hero', slot: 'landscape', wiki: 'Diu, India', fallbackSearch: 'Diu beach', alt: 'Arabian Sea coastline and palm groves of Daman and Diu' },
    { id: 'attire', slot: 'attire', wiki: 'Warli', fallbackSearch: 'Warli painting', alt: 'Warli folk traditions and Tarpa harvest dance heritage' },
    { id: 'landmark', slot: 'landmark', wiki: 'Diu Fort', fallbackSearch: 'Diu Fort', alt: 'Seaside stone bastions and lighthouse of historic Diu Fort' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Silvassa', fallbackSearch: 'Silvassa garden', alt: 'Lush green gardens and islands of Vanganga Lake near Silvassa' },
    { id: 'food', slot: 'food', wiki: 'Thepla', fallbackSearch: 'Thepla', alt: 'Coastal seafood curries alongside crisp spiced Thepla flatbreads' }
  ],
  31: [
    { id: 'hero', slot: 'landscape', wiki: 'India Gate', fallbackSearch: 'India Gate Delhi', alt: 'Sandstone arch of India Gate illuminated along Kartavya Path in New Delhi' },
    { id: 'attire', slot: 'attire', wiki: 'Zardozi', fallbackSearch: 'Zardozi embroidery', alt: 'Intricate metallic-thread Zardozi embroidery heritage of Old Delhi' },
    { id: 'culture', slot: 'dance', wiki: 'Republic Day (India)', fallbackSearch: 'Republic Day parade Delhi', alt: 'Cultural pageantry and performing arts of the national capital' },
    { id: 'landmark', slot: 'landmark', wiki: 'Red Fort', fallbackSearch: 'Red Fort Delhi', alt: 'Red sandstone ramparts of the historic Red Fort in Delhi' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Qutb Minar', fallbackSearch: 'Qutb Minar', alt: 'Fluted sandstone tower of Qutub Minar, UNESCO World Heritage Site' },
    { id: 'food', slot: 'food', wiki: 'Chaat', fallbackSearch: 'Chaat Delhi', alt: 'Crisp tangy Old Delhi Chaat and stuffed parathas' }
  ],
  32: [
    { id: 'hero', slot: 'landscape', wiki: 'Dal Lake', fallbackSearch: 'Dal Lake Srinagar', alt: 'Wooden shikara boats gliding across Dal Lake mirrored by Himalayan peaks' },
    { id: 'attire', slot: 'attire', wiki: 'Pheran', fallbackSearch: 'Kashmiri Pheran', alt: 'Warm embroidered Kashmiri Pheran and woven Pashmina shawl' },
    { id: 'culture', slot: 'dance', wiki: 'Santoor', fallbackSearch: 'Kashmiri Santoor', alt: 'Multi-stringed Kashmiri Santoor and hand-painted papier-mache craft' },
    { id: 'landmark', slot: 'landmark', wiki: 'Gulmarg', fallbackSearch: 'Gulmarg', alt: 'Emerald alpine slopes and pine meadows of Gulmarg' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Vaishno Devi', fallbackSearch: 'Vaishno Devi Trikuta', alt: 'Sacred Trikuta hills in the Jammu region' },
    { id: 'food', slot: 'food', wiki: 'Kahwah', fallbackSearch: 'Kashmiri Kahwa', alt: 'Saffron-and-almond-infused Kashmiri Kahwa served in traditional cups' }
  ],
  33: [
    { id: 'hero', slot: 'landscape', wiki: 'Pangong Tso', fallbackSearch: 'Pangong Tso Ladakh', alt: 'High-altitude sapphire waters of Pangong Tso framed by arid mountains' },
    { id: 'attire', slot: 'attire', wiki: 'Perak (headdress)', fallbackSearch: 'Ladakhi Perak', alt: 'Traditional Ladakhi Goncha robe and turquoise-studded Perak headdress' },
    { id: 'culture', slot: 'dance', wiki: 'Hemis Festival', fallbackSearch: 'Hemis Festival Ladakh', alt: 'Monastic Cham mask dance and long dungchen horns at Hemis Festival' },
    { id: 'landmark', slot: 'landmark', wiki: 'Thikse Monastery', fallbackSearch: 'Thikse Monastery', alt: 'White-and-ochre tiered buildings of Thiksey Monastery above the Indus valley' },
    { id: 'landmark2', slot: 'landmark2', wiki: 'Nubra Valley', fallbackSearch: 'Nubra Valley', alt: 'Bactrian camels amid high-altitude dunes in Nubra Valley' },
    { id: 'food', slot: 'food', wiki: 'Butter tea', fallbackSearch: 'Butter tea', alt: 'Warm Ladakhi butter tea, momos and high-altitude barley delicacies' }
  ],
  34: [
    { id: 'hero', slot: 'landscape', wiki: 'Agatti Island', fallbackSearch: 'Lakshadweep island lagoon', alt: 'Crystal-clear turquoise coral lagoon surrounding Lakshadweep atolls' },
    { id: 'attire', slot: 'attire', wiki: 'Minicoy', fallbackSearch: 'Minicoy Lakshadweep', alt: 'Island seafaring heritage and vibrant Minicoy coastal attire' },
    { id: 'culture', slot: 'dance', wiki: 'Lava dance', fallbackSearch: 'Lakshadweep', alt: 'Rhythmic island Lava and Kolkali drum dances of Lakshadweep' },
    { id: 'landmark', slot: 'landmark', wiki: 'Bangaram Atoll', fallbackSearch: 'Bangaram Atoll', alt: 'White coral sands and palm silhouettes of Bangaram Atoll' },
    { id: 'food', slot: 'food', wiki: 'Malabari cuisine', fallbackSearch: 'Coconut fish curry', alt: 'Fresh coconut-milk fish curry and traditional island rice dishes' }
  ],
  35: [
    { id: 'hero', slot: 'landscape', wiki: 'Promenade Beach, Pondicherry', fallbackSearch: 'Pondicherry Promenade', alt: 'Ochre colonial facades and seaside promenade of Puducherry' },
    { id: 'attire', slot: 'attire', wiki: 'Kanchipuram silk sari', fallbackSearch: 'Tamil silk saree', alt: 'Traditional Tamil-heritage silk sarees and crisp veshti attire' },
    { id: 'culture', slot: 'dance', wiki: 'Auroville', fallbackSearch: 'Matrimandir Auroville', alt: 'Golden geodesic Matrimandir dome at Auroville near Puducherry' },
    { id: 'landmark', slot: 'landmark', wiki: 'Pondicherry', fallbackSearch: 'Pondicherry White Town', alt: 'Bougainvillea-draped heritage streets of White Town, Puducherry' },
    { id: 'food', slot: 'food', wiki: 'Pondicherry cuisine', fallbackSearch: 'South Indian dosa', alt: 'Blend of traditional Tamil dishes and French-influenced bakery breads' }
  ]
};

async function safeJson(url) {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': 'IncredibleIndiaSchoolProject/1.0 (https://github.com/rohan836/incredible-india)' } });
    const txt = await r.text();
    if (r.ok && txt.trim().startsWith('{')) {
      return JSON.parse(txt);
    }
    await sleep(1200 * (i + 1));
  }
  return null;
}

async function batchWikiPageImages(titles) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&redirects=1&titles=${titles.map(encodeURIComponent).join('|')}&prop=pageimages&piprop=original|name&format=json`;
  const d = await safeJson(url);
  if (!d?.query) return {};
  const map = {};
  const norm = {};
  (d.query.normalized || []).forEach(n => { norm[n.to] = n.from; });
  const redir = {};
  (d.query.redirects || []).forEach(rd => { redir[rd.to] = norm[rd.from] || rd.from; });
  for (const page of Object.values(d.query.pages || {})) {
    const orig = redir[page.title] || norm[page.title] || page.title;
    if (page.pageimage && !/\.(svg|pdf|tif|ogg|ogv|webm|gif)$/i.test(page.pageimage)) {
      map[orig] = page.pageimage;
    }
  }
  return map;
}

async function batchCommonsInfo(files) {
  if (!files.length) return {};
  const url = `https://commons.wikimedia.org/w/api.php?action=query&titles=${files.map(f => encodeURIComponent('File:' + f)).join('|')}&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=960&format=json`;
  const d = await safeJson(url);
  if (!d?.query) return {};
  const out = {};
  for (const page of Object.values(d.query.pages || {})) {
    const ii = page?.imageinfo?.[0];
    if (!ii) continue;
    const file = page.title.replace(/^File:/, '');
    const lic = ii.extmetadata?.LicenseShortName?.value || '';
    if (!/CC|Public domain|PD/i.test(lic)) continue;
    if (!/^image\/(jpeg|jpg|png|webp)$/i.test(ii.mime || '')) continue;
    const rawAuthor = (ii.extmetadata?.Artist?.value || 'Wikimedia Commons contributor').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const author = rawAuthor.length > 80 ? rawAuthor.slice(0, 77) + '...' : rawAuthor;
    out[file] = {
      file,
      width: ii.width || 0,
      author: author || 'Wikimedia Commons contributor',
      license: lic,
      licenseUrl: ii.extmetadata?.LicenseUrl?.value || 'https://commons.wikimedia.org/',
      source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
      remote: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=960`,
      thumb: ii.thumburl || ii.url
    };
  }
  return out;
}

async function searchCommonsFallback(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srnamespace=6&srlimit=5&format=json`;
  const d = await safeJson(url);
  const files = (d?.query?.search || [])
    .map(x => x.title.replace(/^File:/, ''))
    .filter(f => /\.(jpe?g|png|webp)$/i.test(f) && !/flag|map|locator|logo|coat_of_arms|emblem|seal/i.test(f));
  if (!files.length) return null;
  const infoMap = await batchCommonsInfo(files);
  for (const f of files) {
    if (infoMap[f] && infoMap[f].width >= 500) return infoMap[f];
  }
  return null;
}

async function processRegion(cat) {
  const queries = REGION_QUERIES[cat.id];
  if (!queries) return { name: cat.name, count: 0 };
  const wikiMap = await batchWikiPageImages(queries.map(q => q.wiki));
  const foundFiles = Object.values(wikiMap);
  const infoMap = await batchCommonsInfo(foundFiles);

  const items = [];
  for (const q of queries) {
    let info = wikiMap[q.wiki] ? infoMap[wikiMap[q.wiki]] : null;
    if (!info && q.fallbackSearch) {
      await sleep(250);
      info = await searchCommonsFallback(q.fallbackSearch);
    }
    if (!info) continue;
    items.push({
      id: q.id,
      slot: q.slot,
      file: info.file,
      alt: q.alt,
      author: info.author,
      license: info.license,
      licenseUrl: info.licenseUrl,
      source: info.source,
      remote: info.remote,
      thumb: info.thumb,
      local: `media/${q.id}.jpg`
    });
  }
  const mediaFile = path.join(ROOT, cat.path, 'media.js');
  fs.writeFileSync(mediaFile, `/* Regional photographs. Source, attribution and licence retained for every file. */\nwindow.REGION_MEDIA = ${JSON.stringify(items.map(({ thumb, ...rest }) => rest), null, 2)};\n`);
  // Store thumb URLs in tmp manifest for polite download
  return { cat, items };
}

async function downloadAll(manifests) {
  let ok = 0, fail = 0;
  for (const { cat, items } of manifests) {
    for (const item of items) {
      const dest = path.join(ROOT, cat.path, item.local);
      if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) {
        ok++;
        continue;
      }
      let saved = false;
      for (const u of [item.thumb, item.remote]) {
        try {
          const r = await fetch(u, { headers: { 'User-Agent': 'IncredibleIndiaSchoolProject/1.0' } });
          if (!r.ok) { await sleep(400); continue; }
          const buf = Buffer.from(await r.arrayBuffer());
          if (buf.length > 5000) {
            fs.mkdirSync(path.dirname(dest), { recursive: true });
            fs.writeFileSync(dest, buf);
            saved = true;
            break;
          }
        } catch {}
        await sleep(350);
      }
      if (saved) ok++; else fail++;
      await sleep(180);
    }
  }
  return { ok, fail };
}

async function main() {
  const targets = catalog.filter(c => c.id !== 13);
  const manifests = [];
  for (const cat of targets) {
    const res = await processRegion(cat);
    manifests.push(res);
    console.log(`${cat.name}: ${res.items.length} curated`);
    await sleep(300);
  }
  console.log('Downloading local image cache...');
  const dl = await downloadAll(manifests);
  console.log(`Download complete: ${dl.ok} cached locally, ${dl.fail} remote-only.`);
}

main();
