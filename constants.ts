
export const INDIAN_STATES = [
  "Uttar Pradesh", "Maharashtra", "Bihar", "West Bengal", "Madhya Pradesh", 
  "Tamil Nadu", "Rajasthan", "Karnataka", "Gujarat", "Andhra Pradesh",
  "Odisha", "Telangana", "Kerala", "Jharkhand", "Assam", "Punjab", "Haryana",
  "Chhattisgarh", "Uttarakhand", "Himachal Pradesh"
];

export const DISTRICTS_BY_STATE: Record<string, string[]> = {
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra", "Meerut", "Prayagraj", "Bareilly", "Aligarh"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad", "Solapur", "Amravati"],
  "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Arrah", "Begusarai"],
  "West Bengal": ["Kolkata", "Howrah", "Darjeeling", "Siliguri", "Asansol", "Durgapur", "Kharagpur"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Sagar", "Rewa", "Ratlam"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Erode"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Kota", "Bikaner", "Ajmer", "Udaipur", "Bhilwara", "Alwar"],
  "Karnataka": ["Bengaluru", "Mysuru", "Hubballi", "Dharwad", "Belagavi", "Mangaluru", "Kalaburagi"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar"],
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Kakinada", "Tirupati"],
  "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar", "Ramagundam"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam", "Palakkad", "Alappuzha"],
  "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Hazaribagh", "Giridih"],
  "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur"],
  "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Pathankot"],
  "Haryana": ["Gurugram", "Faridabad", "Panipat", "Ambala", "Yamunanagar", "Rohtak", "Hisar"],
  "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur", "Korba", "Rajnandgaon", "Jagdalpur", "Ambikapur"],
  "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rudrapur", "Kashipur", "Rishikesh"],
  "Himachal Pradesh": ["Shimla", "Dharamshala", "Solan", "Mandi", "Palampur", "Kullu", "Chamba"]
};

export const WORK_CATEGORIES = [
  { id: "agri", en: "Agriculture", hi: "खेती-बाड़ी" },
  { id: "const", en: "Construction", hi: "निर्माण कार्य" },
  { id: "cleaning", en: "Cleaning", hi: "सफाई कार्य" },
  { id: "driving", en: "Driving", hi: "ड्राइविंग" },
  { id: "loading", en: "Loading/Unloading", hi: "माल ढुलाई" },
  { id: "plumbing", en: "Plumbing", hi: "नलसाजी" },
  { id: "electric", en: "Electrician", hi: "बिजली मिस्त्री" }
];

export const VEHICLE_TYPES = [
  { id: "tractor", en: "Tractor", hi: "ट्रैक्टर" },
  { id: "pickup", en: "Pickup Van", hi: "पिकअप वैन" },
  { id: "jcb", en: "JCB/Excavator", hi: "जेसीबी" },
  { id: "auto", en: "Rickshaw/Auto", hi: "ऑटो" },
  { id: "truck", en: "Truck", hi: "ट्रक" }
];
