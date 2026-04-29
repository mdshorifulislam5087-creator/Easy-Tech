import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON middleware
  app.use(express.json());

  // Create uploads directory if it doesn't exist
  const uploadsDir = path.join(__dirname, "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
  }

  // Configure multer for file uploads
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
    },
  });

  const upload = multer({ 
    storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
  });

  // Serve uploaded files statically
  app.use("/uploads", express.static(uploadsDir));

  // Mock Products API
  let products = [
    {
      id: "1",
      name: "Nebula Phone Pro Max",
      price: 165000,
      description: "The pinnacle of smartphone engineering. Featuring a sapphire display and the fastest neural processor.",
      category: "Phones",
      image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=1000&auto=format&fit=crop",
      features: ["6.7\" OLED Display", "200MP Quad Camera", "1TB Storage", "Satellite Connectivity"]
    },
    {
      id: "2",
      name: "Sonic Earbuds S3 Elite",
      price: 32000,
      description: "Active noise cancellation redesigned. Studio-quality audio in a compact, obsidian shell.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1000&auto=format&fit=crop",
      features: ["Active Noise Cancellation", "Spatial Audio", "48h Battery Life", "Water Resistant"]
    },
    {
      id: "3",
      name: "Apex Drone X1 Cinema",
      price: 215000,
      description: "Cinematic drone with 8K recording capabilities and 360-degree obstacle avoidance.",
      category: "Drones",
      image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=1000&auto=format&fit=crop",
      features: ["8K HDR Video", "45min Flight Time", "15km Range", "AI Object Tracking"]
    },
    {
      id: "4",
      name: "Titan Smartwatch Ultra",
      price: 65000,
      description: "Crafted from aerospace-grade titanium. Monolithic design with advanced health tracking.",
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
      features: ["Titanium Chassis", "ECG & SpO2", "Always-on Display", "7-day Battery"]
    },
    {
      id: "5",
      name: "Quantum Laptop 16 Pro",
      price: 345000,
      description: "The most powerful laptop ever created for creators and engineers. Liquid-cooled performance.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000&auto=format&fit=crop",
      features: ["16-core CPU", "64GB RAM", "4TB SSD", "Liquid Cooling System"]
    },
    {
      id: "6",
      name: "Orbital 4K Projector",
      price: 115000,
      description: "Transform any room into a cinematic experience with 4K laser projection.",
      category: "Entertainment",
      image: "https://images.unsplash.com/photo-1535016120720-40c646bebbcf?q=80&w=1000&auto=format&fit=crop",
      features: ["4K Laser Engine", "3000 Lumens", "Android TV Built-in", "Harman Kardon Audio"]
    },
    {
      id: "7",
      name: "Prism RGB Gaming Keyboard",
      price: 24000,
      description: "Ultra-responsive optical switches with custom RGB lighting for the elite gamer.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1000&auto=format&fit=crop",
      features: ["Optical Switches", "PBT Keycaps", "Wired/Wireless Mode", "Custom RGB"]
    },
    {
      id: "8",
      name: "Lumina Full-Frame Mirrorless",
      price: 195000,
      description: "Full-frame mirrorless camera for professional grade photography and 4K cinema video.",
      category: "Photography",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop",
      features: ["Full Frame Sensor", "In-body Stabilization", "Fast Autofocus", "Weather Sealed"]
    },
    {
      id: "9",
      name: "Nexus VR Pro G2",
      price: 145000,
      description: "Experience the next level of immersive gaming and professional design work in VR.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=1000&auto=format&fit=crop",
      features: ["Dual 4K Panels", "120Hz Refresh Rate", "Precision Tracking", "Wireless Hybrid"]
    },
    {
      id: "10",
      name: "Solar Power Bank 30K",
      price: 14500,
      description: "High-capacity external battery with integrated fast-charging solar panels for adventurers.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1619441160601-38ca797ec489?q=80&w=1000&auto=format&fit=crop",
      features: ["30,000mAh", "Solar Charging", "IP67 Waterproof", "3 Output Ports"]
    },
    {
      id: "11",
      name: "Zenith ANC Headphones",
      price: 45000,
      description: "Master-tuned over-ear headphones with the world's most advanced noise cancellation.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
      features: ["40mm Drivers", "60h Battery", "Multi-point Connection", "Crystal Clear Mic"]
    },
    {
      id: "12",
      name: "Falcon Mini Drone",
      price: 65000,
      description: "Pocket-sized powerhouse. 4K camera under 250g, perfect for travel storytelling.",
      category: "Drones",
      image: "https://images.unsplash.com/photo-1473960103265-9c8111ad49ea?q=80&w=1000&auto=format&fit=crop",
      features: ["4K/60fps Video", "3-axis Gimbal", "31min Flight Time", "Beginner Friendly"]
    },
    {
      id: "13",
      name: "Glacier Gaming PC",
      price: 420000,
      description: "A frozen masterpiece of computing power. Pre-built with the latest flagship components.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=1000&auto=format&fit=crop",
      features: ["RTX 4090", "Intel i9-14900K", "Custom Hardline Tubing", "OLED Case Display"]
    },
    {
      id: "14",
      name: "Pulse Fitness Tracker",
      price: 18500,
      description: "The lightest, most accurate health monitor on the market. Seamlessly integrates with your life.",
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?q=80&w=1000&auto=format&fit=crop",
      features: ["Heart Rate Zones", "Sleep Analysis", "10-day Battery", "NFC Payments"]
    },
    {
      id: "15",
      name: "Obsidian mechanical mouse",
      price: 12500,
      description: "Aerodynamic design with zero-lag wireless connectivity. Built for the fastest reflexes.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=1000&auto=format&fit=crop",
      features: ["32,000 DPI", "Optical Switches", "80g Weight", "Hyper-scroll Wheel"]
    },
    {
      id: "16",
      name: "Nebula Phone Lite",
      price: 55000,
      description: "Premium design, essential features. The perfect entry into the Nebula ecosystem.",
      category: "Phones",
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=1000&auto=format&fit=crop",
      features: ["6.1\" LCD Display", "50MP Dual Camera", "128GB Storage", "Fast Charging"]
    },
    {
      id: "17",
      name: "Arc Smart Ring",
      price: 35000,
      description: "Health monitoring on your finger. Invisible tech for visible wellness.",
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=1000&auto=format&fit=crop",
      features: ["Temp Tracking", "Recovery Score", "5 ATM Waterproof", "Wireless Charging Case"]
    },
    {
      id: "18",
      name: "Eon Gaming Monitor",
      price: 125000,
      description: "Ultra-wide OLED display that wraps around your field of vision for total immersion.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1547119957-630f9c47b935?q=80&w=1000&auto=format&fit=crop",
      features: ["49\" OLED Panel", "240Hz Refresh", "0.03ms Response", "HDR1000"]
    },
    {
      id: "19",
      name: "Echo Smart Speaker",
      price: 22000,
      description: "Room-filling 360-degree sound with a built-in AI assistant that learns your habits.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?q=80&w=1000&auto=format&fit=crop",
      features: ["Hi-Res Audio", "Smart Home Hub", "Privacy Guard", "Multi-room Sync"]
    },
    {
      id: "20",
      name: "Nomad Backpack 20L",
      price: 18500,
      description: "The ultimate vault for your tech. Waterproof, cut-resistant, and charging-ready.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1553062407-98eeb94c6a62?q=80&w=1000&auto=format&fit=crop",
      features: ["Hidden Pockets", "Padded Laptop Sleeve", "Ventilated Back", "Integrated USB"]
    },
    {
      id: "21",
      name: "Vision AR Glasses",
      price: 85000,
      description: "Your digital life projected into the real world. Lightweight design for all-day wear.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1576133030447-405cb0bb9861?q=80&w=1000&auto=format&fit=crop",
      features: ["Micro-LED Optics", "Hand Gesture Control", "Bone Conduction Sound", "Smart Translation"]
    },
    {
      id: "22",
      name: "Studio Desk Mic",
      price: 28000,
      description: "Broadcast-quality USB microphone for creators who refuse to compromise on sound.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1590602847861-f3573acc5ef8?q=80&w=1000&auto=format&fit=crop",
      features: ["Quad Polar Patterns", "Zero-Latency Monitor", "Shock Mount Included", "Touch Mute"]
    },
    {
      id: "23",
      name: "Nova Phone Fold",
      price: 225000,
      description: "The future unfolding. A tablet-sized screen that fits in your pocket.",
      category: "Phones",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000&auto=format&fit=crop",
      features: ["7.6\" Foldable OLED", "Triple Lens Setup", "Under-display Camera", "Stylus Support"]
    },
    {
      id: "24",
      name: "MagSafe Desk Stand",
      price: 8500,
      description: "Precision-milled aluminum stand that charges and displays your phone elegantly.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=1000&auto=format&fit=crop",
      features: ["15W Fast Charge", "Adjustable Angle", "Solid Aluminum", "Cable Management"]
    },
    {
      id: "25",
      name: "Cipher Hardware Wallet",
      price: 15500,
      description: "Maximum security for your digital assets. Secure core technology with a sleek interface.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=1000&auto=format&fit=crop",
      features: ["CC EAL6+ Certified", "Bluetooth Support", "OLED Display", "Biometric Ready"]
    },
    {
      id: "26",
      name: "Stellar Tablet Pro",
      price: 115000,
      description: "A canvas for your imagination. Paper-thin design with more power than most PCs.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1000&auto=format&fit=crop",
      features: ["12.9\" Mini-LED", "M2 Chip Equivalent", "Front-facing 12MP", "Magic Keyboard Support"]
    },
    {
      id: "27",
      name: "Core Mechanical Keypad",
      price: 12000,
      description: "Dedicated macro pad for streamers and professional editors. Fully customizable.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1618384881928-bbcd69f613c7?q=80&w=1000&auto=format&fit=crop",
      features: ["12 Hot-swappable Keys", "OLED Macro Keys", "Rotary Encoder", "USB-C Interface"]
    },
    {
      id: "28",
      name: "Apex Controller G5",
      price: 9500,
      description: "The ultimate gaming peripheral. Drift-free hall effect sensors and remappable paddles.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?q=80&w=1000&auto=format&fit=crop",
      features: ["Hall Effect Sticks", "20h Battery", "Adjustable Triggers", "Low Latency BT"]
    },
    {
      id: "29",
      name: "Lumina 85mm Prime",
      price: 145000,
      description: "Crystal clear portrait lens with breathtaking bokeh and razor-sharp subject isolation.",
      category: "Photography",
      image: "https://images.unsplash.com/photo-1617005814599-a2942439a89c?q=80&w=1000&auto=format&fit=crop",
      features: ["f/1.2 Aperture", "Optical Stabilization", "Weather Sealed", "Fluorine Coating"]
    },
    {
      id: "30",
      name: "Nexus Soundbar Ultra",
      price: 85000,
      description: "Cinematic audio without the clutter. 11.1.4 system with wireless subwoofer and rears.",
      category: "Entertainment",
      image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000&auto=format&fit=crop",
      features: ["Dolby Atmos", "DTS:X", "900W Output", "Alexa/Spotify Built-in"]
    },
    {
      id: "31",
      name: "Nebula Phone SE",
      price: 42000,
      description: "Pure performance in a classic design. The modern tech you need at a smarter price.",
      category: "Phones",
      image: "https://images.unsplash.com/photo-1556656793-06539276d5a2?q=80&w=1000&auto=format&fit=crop",
      features: ["4.7\" Retina", "Fastest Mobile CPU", "IP67 Rating", "Classic Home Button"]
    },
    {
      id: "32",
      name: "Guard Smart Lock",
      price: 24500,
      description: "Your finger is your key. Biometric entry with remote access and tracking.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1558002038-1033906180a5?q=80&w=1000&auto=format&fit=crop",
      features: ["Biometric Sensor", "Auto-lock Technology", "Wi-Fi Bridge Included", "Audit Trail"]
    },
    {
      id: "33",
      name: "Aero Mesh WiFi 7",
      price: 48000,
      description: "Eliminate dead zones with the world's first WiFi 7 mesh system for Gigabit+ speeds.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1000&auto=format&fit=crop",
      features: ["WiFi 7 Tri-band", "6,000 sq ft Coverage", "10Gbps WAN", "Advanced Security"]
    },
    {
      id: "34",
      name: "Prism RGB Mousepad",
      price: 4500,
      description: "Low-friction surface with customizable edge-lighting to complete your setup.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=1000&auto=format&fit=crop",
      features: ["Micro-textured Cloth", "USB Passthrough", "Non-slip Base", "16.8M Colors"]
    },
    {
      id: "35",
      name: "Quantum Nano PC",
      price: 65000,
      description: "Full PC power in the palm of your hand. Ideal for digital signage or home media.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=1000&auto=format&fit=crop",
      features: ["Intel i7 Mobile", "16GB RAM", "512GB NVMe", "Triple 4K Out"]
    },
    {
      id: "36",
      name: "Sonic Bass Tower",
      price: 75000,
      description: "Large-format party speaker with integrated light show and bone-shaking bass.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000&auto=format&fit=crop",
      features: ["2000W Peak Power", "Karaoke Input", "Wheels for Travel", "IPX4 Splashproof"]
    },
    {
      id: "37",
      name: "Sky Eye 4K CCTV",
      price: 12500,
      description: "Crystal clear security camera with AI person detection and night vision.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1000&auto=format&fit=crop",
      features: ["4K Resolution", "Two-way Audio", "No Subscription Needed", "Cloud & SD Rec"]
    },
    {
      id: "38",
      name: "Arc Sleep Buds",
      price: 28000,
      description: "Tiny earbuds designed for side-sleepers to mask noise and play soothing tech-beats.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1000&auto=format&fit=crop",
      features: ["Ultra-thin Profile", "Noise Masking", "App Library", "Alarm Function"]
    },
    {
      id: "39",
      name: "Orbital Portable Projector",
      price: 35000,
      description: "Take the big screen anywhere. Built-in battery and smart apps for movie nights on the go.",
      category: "Entertainment",
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1000&auto=format&fit=crop",
      features: ["1080p Resolution", "2h Battery", "HDMI & WiFi", "Auto-focus"]
    },
    {
      id: "40",
      name: "Nebula Phone XS",
      price: 95000,
      description: "The compact power-user's phone. Everything that makes Nebula great, in a smaller form.",
      category: "Phones",
      image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?q=80&w=1000&auto=format&fit=crop",
      features: ["5.8\" OLED", "Pro Macro Camera", "Stainless Steel", "All-day Battery"]
    },
    {
      id: "41",
      name: "Titan Rugged Watch",
      price: 45000,
      description: "For the extreme. Sapphire glass and military-grade durability for any environment.",
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1000&auto=format&fit=crop",
      features: ["MIL-STD-810H", "Dual Band GPS", "20-day Battery", "Diving Depth to 100m"]
    },
    {
      id: "42",
      name: "Stellar Tablet Air",
      price: 65000,
      description: "Featherlight design for the moving professional. Power meets portability.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1000&auto=format&fit=crop",
      features: ["10.9\" Liquid Retina", "M1 Chip", "Center Stage Camera", "Smart Connector"]
    },
    {
      id: "43",
      name: "Nomad Laptop Sleeve",
      price: 4500,
      description: "Recycled oceanic plastic turned into premium protection. Minimalist and sustainable.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1000&auto=format&fit=crop",
      features: ["Water-repellent", "Impact Protection", "Sustainable Material", "Slim Fit"]
    },
    {
      id: "44",
      name: "Prism Desk Lamp",
      price: 8500,
      description: "Smart lighting that adapts to the time of day to keep your eyes fresh during long sessions.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=1000&auto=format&fit=crop",
      features: ["Circadian Mode", "Wireless Base Charging", "Touch Slider", "CRI 95+"]
    },
    {
      id: "45",
      name: "Sonic Streamer Mic",
      price: 15500,
      description: "Plug-and-play excellence for starting your streaming journey with high-fidelity audio.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1590602847861-f3573acc5ef8?q=80&w=1000&auto=format&fit=crop",
      features: ["Cardioid Pattern", "Built-in Pop Filter", "Desktop Stand", "USB-C Ready"]
    },
    {
      id: "46",
      name: "Cyber Stream Deck",
      price: 22000,
      description: "Complete control over your production. 15 LCD keys that change with your workflow.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1618384881928-bbcd69f613c7?q=80&w=1000&auto=format&fit=crop",
      features: ["15 Visual Keys", "Plugin Support", "Magnetic Stand", "Profile Sync"]
    },
    {
      id: "47",
      name: "Apex Gaming Glasses",
      price: 6500,
      description: "Blue light filtration that doesn't ruin the color. Protect your eyes, save your rank.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1000&auto=format&fit=crop",
      features: ["65% Blue Light Filter", "Oleophobic Coating", "Lightweight TR90", "Case Included"]
    },
    {
      id: "48",
      name: "Quantum Workstation Hub",
      price: 18500,
      description: "One cable to power them all. Connect three 4K monitors and all your peripherals.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?q=80&w=1000&auto=format&fit=crop",
      features: ["Thunderbolt 4", "100W PD Charging", "SD 4.0 Support", "Aluminum Build"]
    },
    {
      id: "49",
      name: "Lumina 35mm f/1.8",
      price: 65000,
      description: "The classic street photography lens. Fast, light, and tack sharp from corner to corner.",
      category: "Photography",
      image: "https://images.unsplash.com/photo-1617005814599-a2942439a89c?q=80&w=1000&auto=format&fit=crop",
      features: ["f/1.8 Large Aperture", "Compact Prime", "Fast Silent AF", "Weather Resistant"]
    },
    {
      id: "50",
      name: "Nova Phone Neo",
      price: 75000,
      description: "Modern flagship power at a balanced price point. Everything a tech fan needs.",
      category: "Phones",
      image: "https://images.unsplash.com/photo-1533228100845-08145b01de14?q=80&w=1000&auto=format&fit=crop",
      features: ["6.4\" AMOLED", "120Hz Fluid Motion", "Fast Charge 65W", "Glass/Metal Body"]
    },
    {
      id: "51",
      name: "Stellar Stylus Pro",
      price: 12500,
      description: "Zero-latency drawing and writing. Magnetic pairing and charging with your tablet.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=1000&auto=format&fit=crop",
      features: ["Pressure Sensitivity", "Tilt Detection", "Magnetic Charge", "Palm Rejection"]
    },
    {
      id: "52",
      name: "Orbital Sound Bar Mini",
      price: 18500,
      description: "Compact sound upgrade for your monitor or bedroom TV with spatial audio support.",
      category: "Entertainment",
      image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000&auto=format&fit=crop",
      features: ["2.1 Channel", "Virtual Surround", "HDMI ARC", "Bluetooth 5.3"]
    },
    {
      id: "53",
      name: "Nebula Phone Ultra 5G",
      price: 195000,
      description: "The absolute flagship. Unparalleled performance with a camera that sees in the dark.",
      category: "Phones",
      image: "https://images.unsplash.com/photo-1592890288564-76628a30a657?q=80&w=1000&auto=format&fit=crop",
      features: ["6.8\" LTPO OLED", "100x Space Zoom", "Under-display Sensor", "12GB RAM"]
    },
    {
      id: "54",
      name: "Guardian Home Hub",
      price: 15500,
      description: "The core of your smart home. Voice control, climate tracking, and security monitoring.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1558002038-1033906180a5?q=80&w=1000&auto=format&fit=crop",
      features: ["Multi-protocol Support", "OLED Status Screen", "Wall Mountable", "Offline Privacy Mode"]
    },
    {
      id: "55",
      name: "Falcon Pro Carbon",
      price: 145000,
      description: "Professional grade mini-drone with real carbon fiber chassis for extreme speed and durability.",
      category: "Drones",
      image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=1000&auto=format&fit=crop",
      features: ["Carbon Fiber Frame", "80kph Top Speed", "4K HDR Rec", "Manual Mode Ready"]
    },
    {
      id: "56",
      name: "Nebula Pad Ultra",
      price: 135000,
      description: "The ultimate creative canvas. Liquid Retina XDR display with incredible peak brightness.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?q=80&w=1000&auto=format&fit=crop",
      features: ["12.9\" XDR Display", "M2 Chip", "Center Stage", "Thunderbolt Port"]
    },
    {
      id: "57",
      name: "Sonic Soundbar Pro",
      price: 55000,
      description: "Bring the theater home. Immerse yourself in multidimensional sound with Dolby Atmos.",
      category: "Entertainment",
      image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000&auto=format&fit=crop",
      features: ["Dolby Atmos", "Wireless Subwoofer", "HDMI eARC", "Voice Control"]
    },
    {
      id: "58",
      name: "Apex Camera Stabilizer",
      price: 42000,
      description: "Professional-grade 3-axis gimbal for mirrorless cameras. Smooth shots, every time.",
      category: "Photography",
      image: "https://images.unsplash.com/photo-1590602847861-f3573acc5ef8?q=80&w=1000&auto=format&fit=crop",
      features: ["3kg Payload", "12h Battery", "OLED Screen", "ActiveTrack 5.0"]
    },
    {
      id: "59",
      name: "Titan Health Ring",
      price: 28000,
      description: "Advanced health tracking in a minimalist design. Monitor sleep, heart rate, and more.",
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=1000&auto=format&fit=crop",
      features: ["24/7 Heart Rate", "Sleep Tracking", "Titanium Build", "7-day Battery"]
    },
    {
      id: "60",
      name: "Quantum Desktop Mini",
      price: 95000,
      description: "Massive power in a compact form. The perfect workstation for tight spaces.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=1000&auto=format&fit=crop",
      features: ["Intel i9 Processor", "32GB RAM", "1TB NVMe SSD", "Thunderbolt 4"]
    },
    {
      id: "61",
      name: "Orbital VR Quest",
      price: 65000,
      description: "Standalone VR headset with breathtaking graphics and intuitive controls.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=1000&auto=format&fit=crop",
      features: ["High-Res Displays", "Hand Tracking", "Immersive Audio", "Vast App Library"]
    },
    {
      id: "62",
      name: "Prism Gaming Headset",
      price: 18500,
      description: "Hear every detail. Professional gaming audio with precise spatial positioning.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
      features: ["7.1 Surround Sound", "Noise-Cancelling Mic", "Memory Foam Pads", "Cross-Platform"]
    },
    {
      id: "63",
      name: "Lumina Lens 50mm",
      price: 85000,
      description: "The essential prime lens. Sharpness and beautiful bokeh for every photographer.",
      category: "Photography",
      image: "https://images.unsplash.com/photo-1617005814599-a2942439a89c?q=80&w=1000&auto=format&fit=crop",
      features: ["f/1.4 Aperture", "Fast Autofocus", "Compact Design", "Premium Glass"]
    },
    {
      id: "64",
      name: "Nexus Smart Plug",
      price: 3500,
      description: "Control your home from anywhere. Schedule devices and monitor energy usage.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1558002038-1033906180a5?q=80&w=1000&auto=format&fit=crop",
      features: ["Voice Control", "Energy Monitoring", "Schedule Setting", "Compact Design"]
    },
    {
      id: "65",
      name: "Solar Outdoor Camera",
      price: 22000,
      description: "Wire-free security. Powered by the sun for continuous protection around your home.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1000&auto=format&fit=crop",
      features: ["1080p HD Video", "Night Vision", "Solar Powered", "Two-Way Audio"]
    },
    {
      id: "66",
      name: "Zenith Wireless Mouse",
      price: 9500,
      description: "Ergonomic design for all-day comfort. Precise tracking on any surface.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=1000&auto=format&fit=crop",
      features: ["Multi-Device Sync", "Rechargeable", "Quiet Clicks", "Customizable Buttons"]
    },
    {
      id: "67",
      name: "Falcon FPV Drone",
      price: 185000,
      description: "Immersive high-speed flight. Experience the world from a bird's-eye view in real-time.",
      category: "Drones",
      image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=1000&auto=format&fit=crop",
      features: ["Low-Latency FPV", "120kph Speed", "Emergency Brake", "4K/60fps Camera"]
    },
    {
      id: "68",
      name: "Glacier Cooling Pad",
      price: 4500,
      description: "Keep your laptop cool and performing at its best during intense work or gaming.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1000&auto=format&fit=crop",
      features: ["Dual High-Speed Fans", "RGB Lighting", "Adjustable Height", "Quiet Operation"]
    },
    {
      id: "69",
      name: "Pulse Smart Scale",
      price: 6500,
      description: "More than just weight. Track body fat, muscle mass, and other vital health metrics.",
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=1000&auto=format&fit=crop",
      features: ["Full Body Analysis", "App Syncing", "Multi-User Support", "Design Aesthetic"]
    },
    {
      id: "70",
      name: "Obsidian Keycap Set",
      price: 5500,
      description: "Customize your keyboard with premium PBT keycaps. Durable and stylish.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1000&auto=format&fit=crop",
      features: ["Double-shot PBT", "Cherry Profile", "ANSI/ISO Support", "Texture Feel"]
    },
    {
      id: "71",
      name: "Nebula Phone Case Pro",
      price: 3500,
      description: "Extreme protection with a minimalist aesthetic. MagSafe compatible for ease of use.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?q=80&w=1000&auto=format&fit=crop",
      features: ["10ft Drop Protection", "MagSafe Ready", "Slim Profile", "Anti-microbial"]
    },
    {
      id: "72",
      name: "Arc Portable Speaker",
      price: 12500,
      description: "Big sound, small footprint. Waterproof and durable for your next outdoor adventure.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?q=80&w=1000&auto=format&fit=crop",
      features: ["IPX7 Waterproof", "15h Battery", "PartyBoost Support", "Built-in Strap"]
    },
    {
      id: "73",
      name: "Eon Gaming Chair",
      price: 35000,
      description: "Ergonomic support for marathon gaming sessions. Premium materials and adjustable design.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1598550476439-6847785fce6d?q=80&w=1000&auto=format&fit=crop",
      features: ["Memory Foam Support", "4D Armrests", "PU Leather", "165° Recline"]
    },
    {
      id: "74",
      name: "Echo Smart Bulb Kit",
      price: 8500,
      description: "Millions of colors at your command. Create the perfect ambiance for any occasion.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=1000&auto=format&fit=crop",
      features: ["16M Colors", "Voice Controlled", "App Scheduling", "Music Sync"]
    },
    {
      id: "75",
      name: "Nomad Travel Tripod",
      price: 15500,
      description: "Professional stability in a packable size. Lightweight carbon fiber for the traveler.",
      category: "Photography",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop",
      features: ["Carbon Fiber", "Ball Head Included", "Monopod Mode", "8kg Payload"]
    },
    {
      id: "76",
      name: "Vision Screen Cleaner",
      price: 1500,
      description: "The ultimate solution for smudge-free displays. Safe for all electronic screens.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1000&auto=format&fit=crop",
      features: ["Alcohol-free", "Microfiber Included", "Anti-static", "Travel-friendly"]
    },
    {
      id: "77",
      name: "Studio Acoustic Panels",
      price: 12000,
      description: "Improve your audio recording environment. Stylish and effective sound absorption.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1590602847861-f3573acc5ef8?q=80&w=1000&auto=format&fit=crop",
      features: ["High-Density Foam", "Hexagon Design", "Easy Installation", "Set of 12"]
    },
    {
      id: "78",
      name: "Nova Phone Strap",
      price: 2500,
      description: "Keep your phone secure and stylish. Comfortable design with adjustable length.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?q=80&w=1000&auto=format&fit=crop",
      features: ["Universal Fit", "Durable Material", "Adjustable", "Quick Release"]
    },
    {
      id: "79",
      name: "MagSafe Car Mount",
      price: 4500,
      description: "Secure and charge your phone while on the road. Powerful magnets and fast wireless charging.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
      features: ["15W MagSafe Charge", "360° Rotation", "Dashboard/Vent Mount", "One-Hand Use"]
    },
    {
      id: "80",
      name: "Cipher Crypto Key",
      price: 8500,
      description: "Physical security for your online accounts. Protect against phishing and unauthorized access.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=1000&auto=format&fit=crop",
      features: ["FIDO2 Certified", "NFC & USB-C", "Water Resistant", "Highly Durable"]
    },
    {
      id: "81",
      name: "Nebula Glass Screen Protector",
      price: 1500,
      description: "Ultra-clear tempered glass with anti-fingerprint coating. The ultimate guard for your display.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?q=80&w=1000&auto=format&fit=crop",
      features: ["9H Hardness", "Oleophobic Coating", "Shatterproof", "EZ-Install Kit"]
    },
    {
      id: "82",
      name: "Sonic Bass Pro Subwoofer",
      price: 35000,
      description: "Deep, room-shaking bass that brings your music and movies to life. Wireless connectivity.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000&auto=format&fit=crop",
      features: ["300W Output", "Wireless Sync", "Compact Design", "Premium Finish"]
    },
    {
      id: "83",
      name: "Apex Flight Goggles",
      price: 45000,
      description: "Immersive FPV experience. High-resolution displays and low-latency transmission.",
      category: "Drones",
      image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=1000&auto=format&fit=crop",
      features: ["Dual HD OLEDs", "Low Latency", "Head Tracking", "Adjustable Fit"]
    },
    {
      id: "84",
      name: "Titan Sport Band",
      price: 4500,
      description: "Durable and comfortable fluoroelastomer band for your active lifestyle. Breathable design.",
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
      features: ["Sweat Resistant", "Ventilated", "Multiple Colors", "Quick Attach"]
    },
    {
      id: "85",
      name: "Quantum External SSD",
      price: 18500,
      description: "Blazing fast storage for people on the go. Rugged design protects your data.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1000&auto=format&fit=crop",
      features: ["2TB Capacity", "1050MB/s Speed", "IP65 Rated", "USB-C Interface"]
    },
    {
      id: "86",
      name: "Orbital Cloud Cam",
      price: 12500,
      description: "Indoor security made simple. AI-powered person and pet detection with cloud storage.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1000&auto=format&fit=crop",
      features: ["2K Resolution", "Two-way Audio", "Night Vision", "Privacy Mode"]
    },
    {
      id: "87",
      name: "Prism RGB Gaming Mouse",
      price: 6500,
      description: "Ultra-lightweight gaming mouse with precision sensor and customizable lighting.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=1000&auto=format&fit=crop",
      features: ["65g Weight", "16K DPI", "RGB Lighting", "Paracord Cable"]
    },
    {
      id: "88",
      name: "Lumina Travel Case",
      price: 8500,
      description: "The perfect companion for your camera gear. Customizable dividers and rugged exterior.",
      category: "Photography",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop",
      features: ["Padded Inserts", "Weatherproof", "Laptop Sleeve", "Ergonomic Straps"]
    },
    {
      id: "89",
      name: "Nexus Smart Thermostat",
      price: 24500,
      description: "Intelligent climate control. Saves energy and keeps your home perfectly comfortable.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1558002038-1033906180a5?q=80&w=1000&auto=format&fit=crop",
      features: ["Learning Mode", "Remote Access", "Eco-Friendly", "Voice Support"]
    },
    {
      id: "90",
      name: "Solar Camping Lantern",
      price: 4500,
      description: "Bright light wherever you go. Solar and USB charging for maximum versatility.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=1000&auto=format&fit=crop",
      features: ["360° Light", "Power Bank Mode", "Foldable", "Waterproof"]
    },
    {
      id: "91",
      name: "Zenith Comfort Keyboard",
      price: 15500,
      description: "Designed for ergonomics. Reduce strain during long typing sessions with this split design.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1000&auto=format&fit=crop",
      features: ["Split Layout", "Wrist Rest", "Mechanical Switches", "Quiet Typing"]
    },
    {
      id: "92",
      name: "Falcon Battery Pack",
      price: 12500,
      description: "Extend your flight time. High-capacity intelligent flight battery for Falcon series.",
      category: "Drones",
      image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=1000&auto=format&fit=crop",
      features: ["Intelligent Management", "31min Extra Time", "Safety Protection", "Fast Charge"]
    },
    {
      id: "93",
      name: "Glacier Thermal Paste",
      price: 1500,
      description: "High-performance thermal compound for maximum heat transfer from your CPU/GPU.",
      category: "Computing",
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=1000&auto=format&fit=crop",
      features: ["Non-Conductive", "Easy Application", "Durable", "High Conductivity"]
    },
    {
      id: "94",
      name: "Pulse Heart Rate Monitor",
      price: 9500,
      description: "Chest-strap monitor for medical-grade accuracy during your toughest workouts.",
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=1000&auto=format&fit=crop",
      features: ["ECG Accuracy", "Bluetooth & ANT+", "Washable Strap", "Waterproof"]
    },
    {
      id: "95",
      name: "Obsidian Mouse Bungee",
      price: 2500,
      description: "Eliminate cable drag. Keep your mouse wire out of the way for a wireless-like experience.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1515248158207-d250f1b05e30?q=80&w=1000&auto=format&fit=crop",
      features: ["Flexible Arm", "Weighted Base", "Non-slip Feet", "Universal Clip"]
    },
    {
      id: "96",
      name: "Nebula Phone Privacy Filter",
      price: 2500,
      description: "Keep your data secure. Limited viewing angle prevents wandering eyes from seeing your screen.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?q=80&w=1000&auto=format&fit=crop",
      features: ["28° Viewing Angle", "Anti-Glare", "Blue Light Filter", "Touch Sensitive"]
    },
    {
      id: "97",
      name: "Arc True Wireless Elite",
      price: 24500,
      description: "Our best-sounding earbuds ever. Master-tuned audio with incredible noise cancellation.",
      category: "Audio",
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1000&auto=format&fit=crop",
      features: ["Lossless Audio", "Adaptive ANC", "6 Mic System", "Wireless Case"]
    },
    {
      id: "98",
      name: "Eon Gaming Desk",
      price: 45000,
      description: "The foundation of your setup. Large surface area with integrated cable management.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1547119957-630f9c47b935?q=80&w=1000&auto=format&fit=crop",
      features: ["Electric Height", "Waterproof Top", "RGB Accents", "Cable Tray"]
    },
    {
      id: "99",
      name: "Echo Smart IR Blaster",
      price: 3500,
      description: "Turn your old devices smart. Control your TV, AC, and more from your phone.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1558002038-1033906180a5?q=80&w=1000&auto=format&fit=crop",
      features: ["360° IR Range", "Voice Control", "Universal Remote", "Smart Schedules"]
    },
    {
      id: "100",
      name: "Nomad Cable Organizer",
      price: 1500,
      description: "Clean up your workspace. High-quality silicone organizers to keep your cables tidy.",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1000&auto=format&fit=crop",
      features: ["Self-Adhesive", "Soft Silicone", "Set of 5", "Universal Fit"]
    },
  ];

  app.get("/api/products", (req, res) => {
    const { category, search } = req.query;
    let filtered = [...products];

    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }

    if (search) {
      const query = String(search).toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    res.json(filtered);
  });

  app.get("/api/products/:id", (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  });

  // Admin API Routes
  const adminAuth = (req, res, next) => {
    const password = req.headers['x-admin-password'];
    if (password === 'easytech5087@faah') { // Updated password
      next();
    } else {
      res.status(401).json({ error: "Unauthorized" });
    }
  };

  app.post("/api/admin/verify", (req, res) => {
    const { password } = req.body;
    if (password === 'easytech5087@faah') {
      res.json({ success: true });
    } else {
      res.status(401).json({ error: "Invalid password" });
    }
  });

  // Image Upload API
  app.post("/api/admin/upload", adminAuth, upload.single("image"), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ url: imageUrl });
  });

  app.post("/api/products", adminAuth, (req, res) => {
    const newProduct = {
      id: Math.random().toString(36).substring(2, 9),
      features: [], // Default empty features
      ...req.body
    };
    products.unshift(newProduct);
    res.json(newProduct);
  });

  app.put("/api/products/:id", adminAuth, (req, res) => {
    const { id } = req.params;
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...req.body };
      res.json(products[index]);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  });

  app.delete("/api/products/:id", adminAuth, (req, res) => {
    const { id } = req.params;
    const initialLength = products.length;
    // @ts-ignore - allowing re-assignment of products for simplicity in mock
    products = products.filter(p => p.id !== id);
    if (products.length < initialLength) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  });

  app.post("/api/checkout", (req, res) => {
    const { items, customer } = req.body;
    console.log("Order received:", { items, customer });
    // Simulate successful order
    res.status(201).json({ 
      message: "Order placed successfully", 
      orderId: Math.random().toString(36).substring(7).toUpperCase() 
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Start the server with error handling to ensure healthy deployment
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
