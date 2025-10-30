import simba32Image from "@/assets/simba32.5r.png";
import simba42Image from "@/assets/simba42.54.jpeg";
import pavingBlocksImage from "@/assets/paving blocks.jpeg";
import deformedSteelBarImage from "@/assets/DEFORMEDSTEELBAR.png";
import bindingWireImage from "@/assets/Binding Wire 16 Gauge (25Kg).png";
import hoopIronImage from "@/assets/HOOP IRON 16 GAUGE.png";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  features: string[];
  fullDescription: string;
}

export const products: Product[] = [
  {
    id: "cement-32-5r",
    name: "Simba Cement 32.5R",
    price: 550,
    image: simba32Image,
    description: "Multi-purpose building compound ideal for home and everyday construction applications",
    features: [
      "Outstanding performance in brickwork and surface finishing",
      "Suitable for floor casting and load-bearing components",
      "Designed specifically for housing developments",
      "Budget-friendly at just KSh 550",
      "No-cost transportation included"
    ],
    fullDescription: "Simba Cement 32.5R stands as a sophisticated pozzolanic blend optimized for diverse building scenarios. This formulation delivers dependable structural integrity and ease of application, positioning it as a top selection for comprehensive construction tasks, spanning from groundwork establishment through final surface treatments."
  },
  {
    id: "simba-power-42-5n",
    name: "Simba Power 42.5N",
    price: 680,
    image: simba42Image,
    description: "Elite-tier construction binder engineered for rigorous building endeavors",
    features: [
      "Exceptional load capacity for intensive operations",
      "Perfect for business complexes and factory installations",
      "Extended service life with reinforced resilience",
      "Contractor-approved specifications",
      "Value-driven at KSh 680 per bag"
    ],
    fullDescription: "Simba Power 42.5N embodies cutting-edge cement technology, meticulously developed for undertakings requiring unmatched robustness and trustworthiness. This elite-class binding agent excels in demanding site conditions, establishing itself as the go-to option for building experts who prioritize uncompromising standards."
  },
  {
    id: "paving-blocks",
    name: "Paving Blocks",
    price: 450,
    image: pavingBlocksImage,
    description: "Durable interlocking paving blocks for driveways, walkways, and outdoor spaces",
    features: [
      "Multiple colors and designs available",
      "High compressive strength and durability",
      "Easy to install and maintain",
      "Perfect for driveways, patios, and pathways",
      "Weather-resistant and long-lasting",
      "Bulk pricing available"
    ],
    fullDescription: "Transform your outdoor spaces with our premium paving blocks. Designed for both residential and commercial applications, these interlocking blocks offer exceptional durability and aesthetic appeal. Ideal for driveways, walkways, patios, and parking areas. Available in various colors, patterns, and sizes to match your design vision. Our paving blocks meet industry standards for strength and weather resistance."
  },
  {
    id: "deformed-steel-bar",
    name: "Deformed Steel Bar",
    price: 450,
    image: deformedSteelBarImage,
    description: "High-strength steel reinforcement bars engineered for structural integrity",
    features: [
      "D8 - KSh 450 | D10 - KSh 750 | D12 - KSh 1,020",
      "D16 - KSh 2,050 | D25 - KSh 5,750",
      "R6 - KSh 210 | R8 - KSh 450 | R10 - KSh 850",
      "R12 - KSh 1,350 | R16 - KSh 2,300",
      "Available in various sizes to match your project needs",
      "FREE NATIONWIDE DELIVERY on all orders"
    ],
    fullDescription: "🏗️ Professional-grade steel reinforcement bars designed for maximum structural performance. Our deformed bars meet international quality standards and are available in multiple sizes for foundations, columns, beams, and slabs. Choose from ribbed (D) or round (R) profiles to suit your specific construction requirements."
  },
  {
    id: "binding-wire-16-gauge",
    name: "Binding Wire 16 Gauge (25Kg)",
    price: 3250,
    image: bindingWireImage,
    description: "Professional galvanized wire for securing steel reinforcement",
    features: [
      "High-quality galvanized steel with rust protection",
      "Flexible and easy to work with",
      "Perfect for tying reinforcement bars",
      "Made from durable low-carbon steel",
      "Excellent tensile strength",
      "Available in matte or bright finish",
      "25 Kg per roll"
    ],
    fullDescription: "Premium binding wire designed for construction professionals. This 16 gauge galvanized wire comes in convenient 25kg rolls and provides the perfect balance of flexibility and strength for securing rebar in concrete work. The galvanized coating ensures long-lasting rust resistance, making it ideal for all weather conditions."
  },
  {
    id: "hoop-iron-16-gauge",
    name: "Hoop Iron 16 Gauge (20 kg)",
    price: 3450,
    image: hoopIronImage,
    description: "Heavy-duty galvanized strapping for masonry and roofing applications",
    features: [
      "Rust-resistant galvanized coating",
      "Ideal for securing building structures",
      "Perfect for masonry wall reinforcement",
      "Suitable for roofing installations",
      "20kg roll for extended projects",
      "16 Gauge thickness for superior strength"
    ],
    fullDescription: "Professional-grade galvanized hoop iron designed for reinforcing masonry walls and securing roofing structures. This 16 gauge strapping offers excellent strength and corrosion resistance for both indoor and outdoor applications. Each 20kg roll provides ample material for substantial construction projects at competitive pricing."
  }
];
