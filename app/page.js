 "use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ScanSearch,
  Brain,
  GitBranch,
  Sparkles,
  ShoppingBasket,
  ShoppingBag,
  ShoppingCart,
  Package,
  Network,
  Target,
  ArrowUpRight,
  Search,
  ChevronDown,
  Bell,
  ArrowRight,
  TrendingUp,
  FileText,
  Plus,
  Minus,
  Trash2,
  Filter,
  Check,
  Download,
  Share2,
  RefreshCw,
  X,
  Sliders,
  HelpCircle,
  Info,
  CheckCircle2,
  ChevronUp,
  Copy,
  User
} from "lucide-react";

const CATALOG = [
  // Daily Essentials Category
  { name: "Amul Taaza Toned Milk Pouch 1L", category: "Daily Essentials", price: 0.85, icon: "🥛", sub: "Daily Fresh Pasteurized Toned Milk" },
  { name: "Mother Dairy Full Cream Milk 1L", category: "Daily Essentials", price: 0.95, icon: "🥛", sub: "Rich Cream Daily Dairy" },
  { name: "Amul Pure Cow Milk 1L", category: "Daily Essentials", price: 0.90, icon: "🥛", sub: "Pure Fresh Cow Milk Pouch" },
  { name: "Amul Fresh Malai Paneer 500g", category: "Daily Essentials", price: 2.80, icon: "🧀", sub: "Pure Cottage Cheese Block" },
  { name: "Amul Fresh Masti Dahi 1kg Tub", category: "Daily Essentials", price: 1.20, icon: "🥛", sub: "Thick Creamy Daily Curd" },
  { name: "Mother Dairy Classic Dahi 400g", category: "Daily Essentials", price: 0.65, icon: "🥛", sub: "Fresh Smooth Daily Curd" },
  { name: "Farm Fresh White Eggs 30 Tray", category: "Daily Essentials", price: 3.99, icon: "🥚", sub: "Value Pack Fresh Eggs" },
  { name: "Farm Fresh Free Range Brown Eggs 12pk", category: "Daily Essentials", price: 2.10, icon: "🥚", sub: "Organic Daily Brown Eggs" },
  { name: "Country Delight Desi Cow Milk 1L", category: "Daily Essentials", price: 1.25, icon: "🥛", sub: "Unprocessed Farm Fresh Milk" },
  { name: "English Oven 100% Whole Wheat Toast Bread", category: "Daily Essentials", price: 0.75, icon: "🍞", sub: "Daily Whole Wheat Sandwich Loaf" },
  { name: "Britannia Daily Fresh White Bread 400g", category: "Daily Essentials", price: 0.55, icon: "🍞", sub: "Classic Soft Daily Sandwich Bread" },
  { name: "Harvest Gold Multigrain Toast Bread", category: "Daily Essentials", price: 0.85, icon: "🍞", sub: "Fiber Rich Daily Bread" },
  { name: "Amul Pasteurised Salted Butter 500g Tub", category: "Daily Essentials", price: 3.49, icon: "🧈", sub: "Creamy Salted Butter Block" },
  { name: "Amul Pure Cow Ghee 1L Tin", category: "Daily Essentials", price: 9.99, icon: "🫙", sub: "Pure Clarified Cow Ghee" },
  { name: "Dabur 100% Pure Natural Honey 500g", category: "Daily Essentials", price: 3.20, icon: "🍯", sub: "Daily Natural Honey Squeeze" },
  { name: "Kissan Real Mixed Fruit Jam 500g", category: "Daily Essentials", price: 1.99, icon: "🫙", sub: "Real Fruit Daily Spread" },
  { name: "Aashirvaad Superior MP Whole Wheat Atta 10kg", category: "Daily Essentials", price: 5.49, icon: "🌾", sub: "Daily Whole Wheat Chakki Flour" },
  { name: "Fortune Sunlite Refined Sunflower Oil 5L", category: "Daily Essentials", price: 8.99, icon: "🌻", sub: "Daily Healthy Cooking Oil Jar" },
  { name: "Dhara Kachi Ghani Pure Mustard Oil 5L", category: "Daily Essentials", price: 9.50, icon: "🫒", sub: "Cold Pressed Mustard Cooking Oil" },
  { name: "Tata Salt Vacuum Evaporated Iodised Salt 1kg", category: "Daily Essentials", price: 0.30, icon: "🧂", sub: "Essential Daily Table Cooking Salt" },
  { name: "India Gate Basmati Rice Everyday 5kg", category: "Daily Essentials", price: 6.99, icon: "🍚", sub: "Daily Cooking Long Grain Rice" },
  { name: "Tata Sampann Unpolished Toor Dal 2kg", category: "Daily Essentials", price: 3.50, icon: "🫘", sub: "Protein Rich Arhar Dal" },
  { name: "Tata Sampann Unpolished Moong Dal 1kg", category: "Daily Essentials", price: 1.95, icon: "🫘", sub: "Split Yellow Moong Dal" },
  { name: "Tata Sampann Unpolished Chana Dal 1kg", category: "Daily Essentials", price: 1.45, icon: "🫘", sub: "Nutritious Split Gram Dal" },
  { name: "Catch Turmeric Powder / Haldi 200g", category: "Daily Essentials", price: 0.65, icon: "🧂", sub: "Essential Daily Spice Powder" },
  { name: "Catch Red Chilli Powder / Lal Mirch 200g", category: "Daily Essentials", price: 0.80, icon: "🌶️", sub: "Pure Spicy Red Pepper Powder" },
  { name: "Everest Garam Masala Powder 100g", category: "Daily Essentials", price: 0.95, icon: "🌶️", sub: "Aromatic Daily Spice Blend" },
  { name: "Fresh Red Onion / Pyaz 5kg Bag", category: "Daily Essentials", price: 1.80, icon: "🧅", sub: "Bulk Daily Kitchen Onions" },
  { name: "Fresh Cooking Potato / Aloo 5kg Bag", category: "Daily Essentials", price: 1.60, icon: "🥔", sub: "Bulk Farm Fresh Potatoes" },
  { name: "Fresh Hybrid Tomato / Tamatar 2kg", category: "Daily Essentials", price: 0.95, icon: "🍅", sub: "Fresh Ripe Cooking Tomatoes" },
  { name: "Fresh Green Chillies & Dhania Combo 250g", category: "Daily Essentials", price: 0.40, icon: "🌿", sub: "Daily Cooking Herb Combo" },
  { name: "Vim Dishwash Bar Lemon 300g 4 Pack", category: "Daily Essentials", price: 0.99, icon: "🧽", sub: "Daily Lemon Kitchen Soap Bar" },
  { name: "Surf Excel Easy Wash Detergent Powder 1kg", category: "Daily Essentials", price: 1.99, icon: "🧺", sub: "Daily Laundry Cleaning Powder" },
  { name: "Dettol Original Bathing Soap 125g 4 Pack", category: "Daily Essentials", price: 2.49, icon: "🧼", sub: "Daily Antibacterial Germ Protection Soap" },
  { name: "Colgate Strong Teeth Toothpaste 200g", category: "Daily Essentials", price: 1.49, icon: "🪥", sub: "Daily Cavity Protection Toothpaste" },
  { name: "Fortune Premium Kachi Ghani Mustard Oil 1L", category: "Daily Essentials", price: 2.10, icon: "🫒", sub: "Daily Mustard Cooking Oil Bottle" },
  { name: "Brooke Bond Red Label Tea 1kg", category: "Daily Essentials", price: 5.99, icon: "☕", sub: "Daily Strong Black Tea Leaves" },
  { name: "Nescafe Classic Instant Coffee Jar 100g", category: "Daily Essentials", price: 3.99, icon: "☕", sub: "Daily Pure Instant Coffee" },
  { name: "Godrej Magic Liquid Handwash Refill 200ml", category: "Daily Essentials", price: 0.25, icon: "🧼", sub: "Daily Antibacterial Soap Powder" },
  { name: "Comfort After Wash Fabric Conditioner 860ml", category: "Daily Essentials", price: 2.80, icon: "🧺", sub: "Daily Laundry Softener Liquid" },
  { name: "Lizol Disinfectant Surface Floor Cleaner 1L", category: "Daily Essentials", price: 2.40, icon: "🧹", sub: "Daily Citrus Disinfectant Cleaner" },
  { name: "Harpic Power Plus Toilet Cleaner 1L", category: "Daily Essentials", price: 2.25, icon: "🚽", sub: "Daily Disinfectant Bowl Cleaner" },
  { name: "Premier Soft Facial Tissues Box 200 Sheet", category: "Daily Essentials", price: 1.50, icon: "🧻", sub: "Daily 2-Ply Soft Tissues" },
  { name: "Pampers Baby Wipes Aloe Vera 72ct", category: "Daily Essentials", price: 1.99, icon: "👶", sub: "Daily Gentle Infant Wipes" },
  { name: "Pedigree Adult Chicken & Vegetables 3kg", category: "Daily Essentials", price: 8.99, icon: "🐶", sub: "Daily Complete Dog Kibble" },
  { name: "Amul Taaza Toned Milk 500ml", category: "Dairy & Eggs", price: 0.45, icon: "🥛", sub: "Pasteurized Toned Milk" },
  { name: "Amul Gold Full Cream Milk 500ml", category: "Dairy & Eggs", price: 0.55, icon: "🥛", sub: "High Cream Whole Milk" },
  { name: "Mother Dairy Cow Milk 500ml", category: "Dairy & Eggs", price: 0.50, icon: "🥛", sub: "Pure Cow Milk" },
  { name: "Amul Butter 100g", category: "Dairy & Eggs", price: 0.80, icon: "🧈", sub: "Pasteurized Salted Butter" },
  { name: "Amul Cheese Slices 200g", category: "Dairy & Eggs", price: 1.60, icon: "🧀", sub: "Rich Creamy Cheese Slices" },
  { name: "Amul Malai Paneer 200g", category: "Dairy & Eggs", price: 1.40, icon: "🧀", sub: "Fresh Cottage Cheese Block" },
  { name: "Amul Masti Dahi 400g", category: "Dairy & Eggs", price: 0.60, icon: "🥛", sub: "Fresh Smooth Curd" },
  { name: "Farm Fresh Eggs 6 Pack", category: "Dairy & Eggs", price: 0.95, icon: "🥚", sub: "Protein Rich White Eggs" },
  { name: "Farm Fresh Eggs 12 Pack", category: "Dairy & Eggs", price: 1.85, icon: "🥚", sub: "Farm Fresh Large Eggs" },
  { name: "English Oven Brown Bread", category: "Bakery & Spreads", price: 0.65, icon: "🍞", sub: "100% Whole Wheat Toast" },
  { name: "Britannia Milk Bread", category: "Bakery & Spreads", price: 0.50, icon: "🍞", sub: "Soft Milk Loaf" },
  { name: "Harvest Gold White Bread", category: "Bakery & Spreads", price: 0.45, icon: "🍞", sub: "Classic Sandwich Bread" },
  { name: "Fresh Pav Bun 6 Pack", category: "Bakery & Spreads", price: 0.35, icon: "🍞", sub: "Soft Bakery Pav" },
  { name: "Amul Salted Masti Buttermilk", category: "Dairy & Eggs", price: 0.25, icon: "🥛", sub: "Spiced Masala Chach 200ml" },
  { name: "Amul Lassi Mango 200ml", category: "Dairy & Eggs", price: 0.35, icon: "🥭", sub: "Sweet Mango Flavored Drink" },
  { name: "Milk", category: "Dairy & Eggs", price: 3.49, icon: "🥛", sub: "Fresh Whole Milk" },
  { name: "Whole Milk", category: "Dairy & Eggs", price: 3.69, icon: "🥛", sub: "Organic Pasteurized" },
  { name: "Skim Milk", category: "Dairy & Eggs", price: 3.29, icon: "🥛", sub: "Fat Free Milk" },
  { name: "Almond Milk", category: "Dairy & Eggs", price: 3.99, icon: "🥛", sub: "Unsweetened Plant Milk" },
  { name: "Oat Milk", category: "Dairy & Eggs", price: 4.49, icon: "🥛", sub: "Creamy Barista Blend" },
  { name: "Bread", category: "Bakery & Spreads", price: 2.99, icon: "🍞", sub: "Whole Grain Toast" },
  { name: "Whole Wheat Bread", category: "Bakery & Spreads", price: 3.29, icon: "🍞", sub: "Fiber Rich Loaf" },
  { name: "White Bread", category: "Bakery & Spreads", price: 2.49, icon: "🍞", sub: "Classic Sandwich Bread" },
  { name: "Multigrain Loaf", category: "Bakery & Spreads", price: 3.89, icon: "🍞", sub: "7-Grain Artisan" },
  { name: "Sourdough Bread", category: "Bakery & Spreads", price: 4.29, icon: "🥖", sub: "Fresh Baked Sourdough" },
  { name: "Croissant", category: "Bakery & Spreads", price: 2.99, icon: "🥐", sub: "French Butter Flake" },
  { name: "Bagels", category: "Bakery & Spreads", price: 3.49, icon: "🥯", sub: "Plain 6-Pack" },
  { name: "Butter", category: "Dairy & Eggs", price: 4.29, icon: "🧈", sub: "Salted Creamery Butter" },
  { name: "Salted Butter", category: "Dairy & Eggs", price: 4.49, icon: "🧈", sub: "Grass-Fed Block" },
  { name: "Unsalted Butter", category: "Dairy & Eggs", price: 4.29, icon: "🧈", sub: "Sweet Cream Baking" },
  { name: "Ghee", category: "Dairy & Eggs", price: 8.99, icon: "🫙", sub: "Clarified Butter Jar" },
  { name: "Eggs", category: "Dairy & Eggs", price: 3.99, icon: "🥚", sub: "Farm Fresh Eggs" },
  { name: "Organic Eggs", category: "Dairy & Eggs", price: 4.99, icon: "🥚", sub: "Grade A Cage-Free" },
  { name: "Jam", category: "Bakery & Spreads", price: 3.89, icon: "🫙", sub: "Strawberry Preserve" },
  { name: "Strawberry Jam", category: "Bakery & Spreads", price: 3.99, icon: "🫙", sub: "Real Fruit Spread" },
  { name: "Blueberry Jam", category: "Bakery & Spreads", price: 4.19, icon: "🫙", sub: "Wild Blueberry Preserve" },
  { name: "Honey", category: "Bakery & Spreads", price: 4.99, icon: "🍯", sub: "Organic Wildflower" },
  { name: "Peanut Butter", category: "Bakery & Spreads", price: 3.79, icon: "🥜", sub: "Creamy Roasted Peanut" },
  { name: "Almond Butter", category: "Bakery & Spreads", price: 6.99, icon: "🥜", sub: "Smooth Creamy Almond" },

  // Blinkit Fresh Produce (Vegetables & Fruits)
  { name: "Fresh Onion / Pyaz 1kg", category: "Fresh Produce", price: 0.40, icon: "🧅", sub: "Fresh Harvest Onion" },
  { name: "Potato / Aloo 1kg", category: "Fresh Produce", price: 0.35, icon: "🥔", sub: "Fresh Cooking Potato" },
  { name: "Hybrid Tomato 1kg", category: "Fresh Produce", price: 0.50, icon: "🍅", sub: "Ripe Red Salad Tomatoes" },
  { name: "Fresh Coriander / Dhania 100g", category: "Fresh Produce", price: 0.20, icon: "🌿", sub: "Aromatic Green Herb" },
  { name: "Fresh Mint / Pudina 100g", category: "Fresh Produce", price: 0.20, icon: "🌿", sub: "Cooling Fresh Mint" },
  { name: "Green Chillies 100g", category: "Fresh Produce", price: 0.15, icon: "🌶️", sub: "Spicy Fresh Green Peppers" },
  { name: "Ginger / Adrak 250g", category: "Fresh Produce", price: 0.45, icon: "🫚", sub: "Aromatic Spice Root" },
  { name: "Garlic / Lahsun 250g", category: "Fresh Produce", price: 0.60, icon: "🧄", sub: "Fresh Garlic Bulbs" },
  { name: "Juicy Lemon 4 Pack", category: "Fresh Produce", price: 0.30, icon: "🍋", sub: "Fresh Yellow Citrus" },
  { name: "Robusta Bananas 1kg", category: "Fresh Produce", price: 0.65, icon: "🍌", sub: "Sweet Energy Bananas" },
  { name: "Royal Gala Apples 500g", category: "Fresh Produce", price: 1.50, icon: "🍎", sub: "Crisp Sweet Red Apples" },
  { name: "Alphonso Mangoes 1kg", category: "Fresh Produce", price: 3.99, icon: "🥭", sub: "King of Mangoes" },
  { name: "Nagpur Oranges 1kg", category: "Fresh Produce", price: 1.20, icon: "🍊", sub: "Juicy Sweet Citrus" },
  { name: "Fresh Cucumber / Kheera 500g", category: "Fresh Produce", price: 0.35, icon: "🥒", sub: "Crispy Salad Cucumber" },
  { name: "Red Carrots / Gajar 500g", category: "Fresh Produce", price: 0.40, icon: "🥕", sub: "Sweet Red Carrots" },
  { name: "Fresh Spinach / Palak 250g", category: "Fresh Produce", price: 0.30, icon: "🥬", sub: "Iron Rich Baby Leaves" },
  { name: "Green Capsicum 250g", category: "Fresh Produce", price: 0.40, icon: "🫑", sub: "Crunchy Bell Pepper" },
  { name: "Lady Finger / Bhindi 250g", category: "Fresh Produce", price: 0.35, icon: "🥬", sub: "Tender Green Okra" },
  { name: "Garlic", category: "Fresh Produce", price: 0.99, icon: "🧄", sub: "Fresh Organic Bulb" },
  { name: "Fresh Garlic Bulb", category: "Fresh Produce", price: 1.19, icon: "🧄", sub: "White Italian Garlic" },
  { name: "Avocado", category: "Fresh Produce", price: 1.49, icon: "🥑", sub: "Ripe Hass Avocado" },
  { name: "Ripe Hass Avocado", category: "Fresh Produce", price: 1.69, icon: "🥑", sub: "Creamy Hass Single" },
  { name: "Guacamole", category: "Fresh Produce", price: 4.49, icon: "🥑", sub: "Chunky Dip" },
  { name: "Fresh Guacamole Dip", category: "Fresh Produce", price: 4.99, icon: "🥑", sub: "Pico de Gallo Avocado" },
  { name: "Tomatoes", category: "Fresh Produce", price: 2.29, icon: "🍅", sub: "Vine Ripe Red" },
  { name: "Vine Red Tomatoes", category: "Fresh Produce", price: 2.69, icon: "🍅", sub: "Organic Beefsteak 1lb" },
  { name: "Onions", category: "Fresh Produce", price: 1.79, icon: "🧅", sub: "Yellow Cooking Onions" },
  { name: "Yellow Onions", category: "Fresh Produce", price: 1.99, icon: "🧅", sub: "Sweet Cooking Mesh 2lb" },
  { name: "Potatoes", category: "Fresh Produce", price: 2.99, icon: "🥔", sub: "Russet Baking Mesh" },
  { name: "Spinach", category: "Fresh Produce", price: 2.49, icon: "🥬", sub: "Fresh Baby Leaves" },
  { name: "Apples", category: "Fresh Produce", price: 3.49, icon: "🍎", sub: "Crisp Honeycrisp" },
  { name: "Bananas", category: "Fresh Produce", price: 1.29, icon: "🍌", sub: "Fresh Yellow Bunch" },
  { name: "Fresh Bananas Bunch", category: "Fresh Produce", price: 1.49, icon: "🍌", sub: "Organic Ripe Yellow" },
  { name: "Lemon Citrus 4pk", category: "Fresh Produce", price: 2.29, icon: "🍋", sub: "Juicy Yellow Meyer" },
  { name: "Fresh Cilantro Bunch", category: "Fresh Produce", price: 0.99, icon: "🌿", sub: "Herb Garnish Green" },

  // Blinkit Atta, Rice, Oil & Spices (Pantry Essentials)
  { name: "Aashirvaad Shudh Chakki Atta 5kg", category: "Pantry & Spices", price: 3.49, icon: "🌾", sub: "100% Whole Wheat Flour" },
  { name: "Fortune Sunlite Sunflower Oil 1L", category: "Pantry & Spices", price: 1.89, icon: "🫒", sub: "Refined Cooking Oil" },
  { name: "Dhara Kachi Ghani Mustard Oil 1L", category: "Pantry & Spices", price: 1.99, icon: "🫒", sub: "Pure Cold Pressed Mustard Oil" },
  { name: "Tata Salt Vacuum Evaporated 1kg", category: "Pantry & Spices", price: 0.35, icon: "🧂", sub: "Iodized Cooking Salt" },
  { name: "India Gate Basmati Rice Feast 1kg", category: "Pantry & Spices", price: 1.89, icon: "🍚", sub: "Long Grain Aromatic Rice" },
  { name: "Tata Sampann Unpolished Toor Dal 1kg", category: "Pantry & Spices", price: 1.99, icon: "🫘", sub: "High Protein Arhar Dal" },
  { name: "Tata Sampann Moong Dal 500g", category: "Pantry & Spices", price: 1.20, icon: "🫘", sub: "Yellow Split Moong" },
  { name: "Tata Sampann Chana Dal 500g", category: "Pantry & Spices", price: 0.95, icon: "🫘", sub: "Clean Bengal Gram" },
  { name: "Pure Sugar 1kg", category: "Pantry & Spices", price: 0.65, icon: "🧊", sub: "Refined White Sugar" },
  { name: "Everest Garam Masala 100g", category: "Pantry & Spices", price: 0.95, icon: "🌶️", sub: "Indian Spice Blend" },
  { name: "MDH Deggi Mirch Powder 100g", category: "Pantry & Spices", price: 1.10, icon: "🌶️", sub: "Red Chilli Powder" },
  { name: "Catch Turmeric / Haldi Powder 100g", category: "Pantry & Spices", price: 0.55, icon: "🟡", sub: "Pure Turmeric Powder" },
  { name: "Maggi 2-Minute Masala Noodles 4-Pack", category: "Pantry & Spices", price: 0.85, icon: "🍜", sub: "Classic Indian Spiced Noodles" },
  { name: "Sunfeast Yippee Noodles 4-Pack", category: "Pantry & Spices", price: 0.80, icon: "🍜", sub: "Non-Sticky Tasty Noodles" },
  { name: "Flour", category: "Pantry & Spices", price: 2.79, icon: "🌾", sub: "All Purpose Wheat" },
  { name: "Whole Wheat Flour", category: "Pantry & Spices", price: 3.19, icon: "🌾", sub: "Stone Ground Unbleached" },
  { name: "Rice", category: "Pantry & Spices", price: 4.29, icon: "🍚", sub: "Long Grain Basmati" },
  { name: "Basmati Rice", category: "Pantry & Spices", price: 5.49, icon: "🍚", sub: "Aromatic Premium Long" },
  { name: "Jasmine Rice", category: "Pantry & Spices", price: 4.99, icon: "🍚", sub: "Fragrant White Rice" },
  { name: "Sugar", category: "Pantry & Spices", price: 3.99, icon: "🧊", sub: "Pure Cane Sugar" },
  { name: "Brown Sugar", category: "Pantry & Spices", price: 2.89, icon: "🧊", sub: "Dark Moisture Granules" },
  { name: "Salt", category: "Pantry & Spices", price: 1.49, icon: "🧂", sub: "Iodized Sea Salt" },
  { name: "Sea Salt", category: "Pantry & Spices", price: 2.29, icon: "🧂", sub: "Coarse Grind Himalayan" },
  { name: "Black Pepper", category: "Pantry & Spices", price: 2.99, icon: "🧂", sub: "Ground Black Peppercorn" },
  { name: "Cooking Oil", category: "Pantry & Spices", price: 6.99, icon: "🫒", sub: "Pure Vegetable Oil" },
  { name: "Olive Oil", category: "Pantry & Spices", price: 8.99, icon: "🫒", sub: "Extra Virgin Cold Pressed" },
  { name: "Canola Oil", category: "Pantry & Spices", price: 4.99, icon: "🫒", sub: "Heart Healthy Refined" },
  { name: "Pasta", category: "Pantry & Spices", price: 1.99, icon: "🍝", sub: "Italian Semolina Penne" },
  { name: "Semolina Penne Pasta", category: "Pantry & Spices", price: 2.29, icon: "🍝", sub: "Italian Durum Wheat" },
  { name: "Spaghetti Pasta", category: "Pantry & Spices", price: 2.19, icon: "🍝", sub: "Traditional Long Strand" },
  { name: "Macaroni Pasta", category: "Pantry & Spices", price: 1.89, icon: "🍝", sub: "Elbow Cheese Pasta" },
  { name: "Tomato Sauce", category: "Pantry & Spices", price: 2.49, icon: "🥫", sub: "Classic Marinara" },
  { name: "Tomato Paste", category: "Pantry & Spices", price: 1.29, icon: "🥫", sub: "Concentrated Tomato" },

  // Blinkit Munchies & Snacks
  { name: "Lay's India's Magic Masala Chips", category: "Snacks", price: 0.30, icon: "🥔", sub: "Spiced Masala Potato Chips" },
  { name: "Lay's Cream & Onion Chips", category: "Snacks", price: 0.30, icon: "🥔", sub: "Sour Cream & Onion" },
  { name: "Kurkure Masala Munch", category: "Snacks", price: 0.30, icon: "🥨", sub: "Crunchy Spiced Snack" },
  { name: "Bingo Tedhe Medhe", category: "Snacks", price: 0.25, icon: "🥨", sub: "Tangy Masala Sticks" },
  { name: "Haldiram's Nagpur Bhujia Sev 200g", category: "Snacks", price: 0.85, icon: "🍿", sub: "Crispy Sev Namkeen" },
  { name: "Haldiram's All in One Mix 200g", category: "Snacks", price: 0.90, icon: "🥜", sub: "Spiced Mixture Namkeen" },
  { name: "Doritos Nacho Cheese Chips", category: "Snacks", price: 0.60, icon: "📐", sub: "Cheesy Tortilla Chips" },
  { name: "Act II Golden Butter Microwave Popcorn", category: "Snacks", price: 0.50, icon: "🍿", sub: "Instant Hot Popcorn" },
  { name: "Uncle Chipps Spicy Treat", category: "Snacks", price: 0.30, icon: "🥔", sub: "Classic Indian Wafers" },
  { name: "Britannia Good Day Cashew Biscuits", category: "Snacks", price: 0.40, icon: "🍪", sub: "Rich Butter Cashew Biscuits" },
  { name: "Parle-G Glucose Biscuits", category: "Snacks", price: 0.15, icon: "🍪", sub: "Original Energy Biscuits" },
  { name: "Cadbury Oreo Chocolate Cookies", category: "Snacks", price: 0.45, icon: "🍪", sub: "Vanilla Cream Sandwich" },
  { name: "Sunfeast Dark Fantasy Choco Fills", category: "Snacks", price: 0.65, icon: "🍫", sub: "Molten Choco Cookies" },
  { name: "Britannia Marie Gold Biscuits", category: "Snacks", price: 0.35, icon: "🍪", sub: "Crispy Tea Time Biscuits" },
  { name: "Chips", category: "Snacks", price: 3.99, icon: "🥔", sub: "Crispy Kettle Potato" },
  { name: "Kettle Potato Chips", category: "Snacks", price: 4.29, icon: "🥔", sub: "Sea Salt & Vinegar" },
  { name: "Tortilla Chips Salted", category: "Snacks", price: 3.89, icon: "📐", sub: "Restaurant Style Triangle" },
  { name: "Peanuts", category: "Snacks", price: 2.99, icon: "🥜", sub: "Roasted Salted Mix" },
  { name: "Roasted Salted Peanuts", category: "Snacks", price: 3.19, icon: "🥜", sub: "Crunchy Dry Roasted" },
  { name: "Mixed Nuts Deluxe", category: "Snacks", price: 7.99, icon: "🥜", sub: "Cashews Almonds Pecans" },
  { name: "Salsa", category: "Snacks", price: 3.29, icon: "🥫", sub: "Chunky Tomato Dip" },
  { name: "Chunky Salsa Dip", category: "Snacks", price: 3.69, icon: "🥫", sub: "Medium Roast Jalapeno" },
  { name: "Spicy Nacho Cheese Dip", category: "Snacks", price: 3.49, icon: "🫕", sub: "Warm Creamy Cheddar" },
  { name: "Popcorn", category: "Snacks", price: 2.89, icon: "🍿", sub: "Butter Microwave Box" },
  { name: "Microwave Butter Popcorn", category: "Snacks", price: 3.19, icon: "🍿", sub: "Movie Theater Extra Butter" },
  { name: "Chocolate", category: "Snacks", price: 2.99, icon: "🍫", sub: "70% Dark Cocoa Bar" },
  { name: "70% Dark Chocolate Bar", category: "Snacks", price: 3.49, icon: "🍫", sub: "Swiss Artisanal Dark" },
  { name: "Protein Bar", category: "Snacks", price: 2.49, icon: "🍫", sub: "20g Whey Protein" },
  { name: "Whey Protein Bar 20g", category: "Snacks", price: 2.89, icon: "🍫", sub: "Chocolate Peanut Fudge" },
  { name: "Pretzels", category: "Snacks", price: 2.79, icon: "🥨", sub: "Mini Salted Knots" },
  { name: "Gummy Bears Fruit", category: "Snacks", price: 2.49, icon: "🧸", sub: "Assorted Chewy Gummies" },

  // Blinkit Cold Drinks & Beverages
  { name: "Coca-Cola Soft Drink 750ml", category: "Beverages", price: 0.50, icon: "🥤", sub: "Chilled Carbonated Soda" },
  { name: "Thums Up Soft Drink 750ml", category: "Beverages", price: 0.50, icon: "🥤", sub: "Strong Fizzy Cola" },
  { name: "Sprite Lemon Soda 750ml", category: "Beverages", price: 0.50, icon: "🥤", sub: "Refreshing Clear Lime" },
  { name: "Pepsi Cola 750ml", category: "Beverages", price: 0.48, icon: "🥤", sub: "Crisp Sparkling Drink" },
  { name: "Red Bull Energy Drink 250ml", category: "Beverages", price: 1.60, icon: "⚡", sub: "Vitalizes Body & Mind" },
  { name: "Frooti Mango Drink 1.2L", category: "Beverages", price: 0.95, icon: "🧃", sub: "Real Mango Juice Drink" },
  { name: "Real Fruit Power Orange Juice 1L", category: "Beverages", price: 1.35, icon: "🧃", sub: "100% Fruit Juice" },
  { name: "Maaza Mango Drink 600ml", category: "Beverages", price: 0.55, icon: "🧃", sub: "Thick Mango Nectar" },
  { name: "Bisleri Purified Water 1L", category: "Beverages", price: 0.25, icon: "💧", sub: "Packaged Drinking Water" },
  { name: "Nescafe Cold Coffee Can 180ml", category: "Beverages", price: 0.85, icon: "☕", sub: "Chilled Creamy Coffee" },
  { name: "Schweppes Tonic Water", category: "Beverages", price: 0.65, icon: "🫧", sub: "Sparkling Mixer" },
  { name: "Coffee", category: "Beverages", price: 8.99, icon: "☕", sub: "Dark Roast Ground" },
  { name: "Dark Roast Coffee", category: "Beverages", price: 9.49, icon: "☕", sub: "100% Arabica Whole Bean" },
  { name: "Tea", category: "Beverages", price: 3.49, icon: "🫖", sub: "Earl Grey Herbal" },
  { name: "Earl Grey Tea", category: "Beverages", price: 3.89, icon: "🫖", sub: "Bergamot Black Tea 20ct" },
  { name: "Green Tea", category: "Beverages", price: 3.99, icon: "🍵", sub: "Organic Antioxidant" },
  { name: "Orange Juice", category: "Beverages", price: 3.99, icon: "🧃", sub: "100% Cold Pressed" },
  { name: "Pure Orange Juice", category: "Beverages", price: 4.29, icon: "🧃", sub: "Pulp Free Florida Citrus" },
  { name: "Apple Juice", category: "Beverages", price: 3.49, icon: "🧃", sub: "Pure Harvested Apple" },
  { name: "Soda", category: "Beverages", price: 1.99, icon: "🥤", sub: "Sparkling Flavored Can" },
  { name: "Cola", category: "Beverages", price: 2.49, icon: "🥤", sub: "Original Recipe Soda" },
  { name: "Cola Original", category: "Beverages", price: 2.69, icon: "🥤", sub: "Classic Fizzy Can" },
  { name: "Beer", category: "Beverages", price: 9.99, icon: "🍺", sub: "Craft Lager 6-Pack" },
  { name: "Craft Beer Lager 6pk", category: "Beverages", price: 10.99, icon: "🍺", sub: "Golden Premium Pint" },
  { name: "Wine", category: "Beverages", price: 12.99, icon: "🍷", sub: "Cabernet Sauvignon" },
  { name: "Cabernet Sauvignon Wine", category: "Beverages", price: 14.99, icon: "🍷", sub: "Vintage Oak Cask Red" },
  { name: "Energy Drink", category: "Beverages", price: 2.99, icon: "⚡", sub: "Citrus Vitamin Boost" },
  { name: "Energy Drink Citrus", category: "Beverages", price: 3.19, icon: "⚡", sub: "Taurine Zero Sugar" },
  { name: "Electrolyte Sports Drink", category: "Beverages", price: 2.19, icon: "🥤", sub: "Lemon Lime Hydration" },
  { name: "Natural Spring Water 24pk", category: "Beverages", price: 5.99, icon: "💧", sub: "Purified Mineral Bottles" },
  { name: "Sparkling Mineral Water", category: "Beverages", price: 2.49, icon: "🫧", sub: "Italian Carbonated Glass" },

  // Blinkit Tea, Coffee & Breakfast
  { name: "Brooke Bond Red Label Tea 500g", category: "Breakfast", price: 2.49, icon: "🫖", sub: "Strong CTC Black Tea" },
  { name: "Tata Tea Gold Premium 500g", category: "Breakfast", price: 2.79, icon: "🫖", sub: "Rich Long Leaf Tea" },
  { name: "Society Tea Leaf 250g", category: "Breakfast", price: 1.65, icon: "🫖", sub: "Traditional Indian Chai" },
  { name: "Nescafe Classic Instant Coffee 50g", category: "Breakfast", price: 1.99, icon: "☕", sub: "100% Pure Coffee Granules" },
  { name: "Bru Instant Coffee 50g", category: "Breakfast", price: 1.49, icon: "☕", sub: "Coffee Chicory Blend" },
  { name: "Bournvita Chocolate Health Drink 500g", category: "Breakfast", price: 2.99, icon: "🥛", sub: "Malted Chocolate Mix" },
  { name: "Horlicks Classic Malt 500g", category: "Breakfast", price: 3.29, icon: "🥛", sub: "Nourishing Health Drink" },
  { name: "Kellogg's Corn Flakes 475g", category: "Breakfast", price: 2.49, icon: "🥣", sub: "Crispy Breakfast Cereal" },
  { name: "Quaker Instant Oats 400g", category: "Breakfast", price: 1.49, icon: "🌾", sub: "100% Whole Grain Oats" },

  // Blinkit Sweet Tooth & Chocolates
  { name: "Cadbury Dairy Milk Silk Chocolate 150g", category: "Snacks", price: 1.99, icon: "🍫", sub: "Smooth Creamy Milk Chocolate" },
  { name: "Cadbury 5 Star Chocolate Bar 40g", category: "Snacks", price: 0.35, icon: "🍫", sub: "Chewy Caramel Chocolate" },
  { name: "Nestle KitKat 4-Finger Chocolate", category: "Snacks", price: 0.45, icon: "🍫", sub: "Crispy Wafer Chocolate" },
  { name: "Nestle Munch Crisp Chocolate", category: "Snacks", price: 0.15, icon: "🍫", sub: "Crunchy Wafer Bar" },
  { name: "Ferrero Rocher 16 Pieces", category: "Snacks", price: 7.99, icon: "🍬", sub: "Hazelnut Chocolate Gift Box" },
  { name: "Snickers Peanut Bar 45g", category: "Snacks", price: 0.60, icon: "🍫", sub: "Peanut Nougat Caramel" },
  { name: "Haldiram's Gulab Jamun Tin 1kg", category: "Snacks", price: 2.99, icon: "🫙", sub: "Soft Milk Solid Sweets" },
  { name: "Haldiram's Soan Papdi 500g", category: "Snacks", price: 1.75, icon: "🍬", sub: "Flaky Cardamom Sweet" },

  // Blinkit Pharmacy & 10-Minute Health Care
  { name: "Crocin Advance Paracetamol 650mg", category: "Pharmacy & Medicines", price: 0.40, icon: "💊", sub: "Fast Fever & Pain Relief" },
  { name: "Digene Acidity Relief Mint Gel", category: "Pharmacy & Medicines", price: 1.20, icon: "🧪", sub: "Antacid Neutralizing Liquid" },
  { name: "Volini Pain Relief Spray 50g", category: "Pharmacy & Medicines", price: 1.99, icon: "🧴", sub: "Quick Joint Pain Mist" },
  { name: "ENO Fruit Salt Fast Relief", category: "Pharmacy & Medicines", price: 0.30, icon: "🫧", sub: "Instant Gas Relief Sachet" },
  { name: "Vicks Vaporub 50g", category: "Pharmacy & Medicines", price: 1.10, icon: "🫙", sub: "Cough & Cold Balm" },
  { name: "Vicks Inhaler Relief", category: "Pharmacy & Medicines", price: 0.65, icon: "👃", sub: "Nasal Decongestant Keyring" },
  { name: "Dettol Antiseptic Liquid 250ml", category: "Pharmacy & Medicines", price: 1.49, icon: "🧴", sub: "First Aid & Hygiene Disinfectant" },
  { name: "Band-Aid Washproof Strips 10ct", category: "Pharmacy & Medicines", price: 0.45, icon: "🩹", sub: "Adhesive Wound Care" },
  { name: "Strepsils Sore Throat Lozenges", category: "Pharmacy & Medicines", price: 0.50, icon: "🍬", sub: "Honey Lemon Throat Relief" },
  { name: "Cetzine Antihistamine Tablets", category: "Pharmacy & Medicines", price: 0.35, icon: "💊", sub: "Allergy Cold Relief" },
  { name: "Moov Pain Relief Balm", category: "Pharmacy & Medicines", price: 0.95, icon: "🧴", sub: "Ayurvedic Backache Ointment" },
  { name: "ORS Apple Drink Hydration 200ml", category: "Pharmacy & Medicines", price: 0.40, icon: "🧃", sub: "Electrolyte Recovery Drink" },
  { name: "Paracetamol", category: "Pharmacy & Medicines", price: 4.99, icon: "💊", sub: "500mg Fever Relief" },
  { name: "Paracetamol 500mg", category: "Pharmacy & Medicines", price: 4.99, icon: "💊", sub: "Extra Strength Analgesic" },
  { name: "Aspirin", category: "Pharmacy & Medicines", price: 4.49, icon: "🩺", sub: "Pain Relief Tablets" },
  { name: "Aspirin 300mg", category: "Pharmacy & Medicines", price: 4.49, icon: "🩺", sub: "Coated Cardioprotective" },
  { name: "Ibuprofen 400mg", category: "Pharmacy & Medicines", price: 5.49, icon: "💊", sub: "Anti-Inflammatory Relief" },
  { name: "Vitamin C", category: "Pharmacy & Medicines", price: 7.99, icon: "🍊", sub: "1000mg Immune Boost" },
  { name: "Vitamin C 1000mg", category: "Pharmacy & Medicines", price: 7.99, icon: "🍊", sub: "Effervescent Tablets" },
  { name: "Vitamin D3 Drops", category: "Pharmacy & Medicines", price: 8.99, icon: "☀️", sub: "2000 IU Bone Care" },
  { name: "Multivitamins", category: "Pharmacy & Medicines", price: 11.99, icon: "💊", sub: "Daily Essential Capsules" },
  { name: "Multivitamin Capsules", category: "Pharmacy & Medicines", price: 11.99, icon: "💊", sub: "Complete Daily Nutrition" },
  { name: "Zinc Supplements", category: "Pharmacy & Medicines", price: 6.99, icon: "🧪", sub: "50mg Immune Mineral" },
  { name: "Omega-3", category: "Pharmacy & Medicines", price: 12.99, icon: "🐟", sub: "Fish Oil Concentrated" },
  { name: "Omega-3 Fish Oil", category: "Pharmacy & Medicines", price: 12.99, icon: "🐟", sub: "1000mg EPA/DHA Softgels" },
  { name: "Bandages", category: "Pharmacy & Medicines", price: 3.29, icon: "🩹", sub: "Sterile Adhesive Strips" },
  { name: "Bandages Waterproof", category: "Pharmacy & Medicines", price: 3.49, icon: "🩹", sub: "Assorted Flexible Strips" },
  { name: "Hand Sanitizer", category: "Pharmacy & Medicines", price: 2.99, icon: "🧴", sub: "70% Alcohol Gel" },
  { name: "Hand Sanitizer 70%", category: "Pharmacy & Medicines", price: 2.99, icon: "🧴", sub: "Pocket Sized Gel" },
  { name: "Antacid", category: "Pharmacy & Medicines", price: 3.99, icon: "🧪", sub: "Fast Digestive Relief" },
  { name: "Antacid Fast Relief", category: "Pharmacy & Medicines", price: 4.29, icon: "🧪", sub: "Chewable Mint Antacid" },
  { name: "Cough Syrup", category: "Pharmacy & Medicines", price: 6.49, icon: "🫙", sub: "Herbal Soothing Formula" },
  { name: "Cough Syrup Herbal", category: "Pharmacy & Medicines", price: 6.49, icon: "🫙", sub: "Honey & Thyme Formula" },
  { name: "Cough Drops Cherry", category: "Pharmacy & Medicines", price: 2.99, icon: "🍬", sub: "Sore Throat Lozenge" },
  { name: "First Aid Kit", category: "Pharmacy & Medicines", price: 14.99, icon: "🧰", sub: "Emergency Medical Kit" },
  { name: "First Aid Kit Emergency", category: "Pharmacy & Medicines", price: 15.99, icon: "🧰", sub: "Compact 50-Piece Kit" },
  { name: "Thermometer", category: "Pharmacy & Medicines", price: 9.99, icon: "🌡️", sub: "Digital Quick Read" },
  { name: "Digital Thermometer", category: "Pharmacy & Medicines", price: 10.99, icon: "🌡️", sub: "10-Second Memory Thermometer" },
  { name: "Allergy Relief", category: "Pharmacy & Medicines", price: 8.49, icon: "💊", sub: "24h Antihistamine" },
  { name: "Allergy Relief 24h", category: "Pharmacy & Medicines", price: 8.49, icon: "💊", sub: "Non-Drowsy Allergy Tablets" },
  { name: "Nose Spray Saline", category: "Pharmacy & Medicines", price: 4.99, icon: "👃", sub: "Gentle Decongestant Mist" },
  { name: "Eye Drops Hydrating", category: "Pharmacy & Medicines", price: 5.99, icon: "👁️", sub: "Soothing Lubricant Drops" },
  { name: "Pain Relief Balm", category: "Pharmacy & Medicines", price: 5.49, icon: "🧴", sub: "Topical Ointment" },
  { name: "Heating Pad Instant", category: "Pharmacy & Medicines", price: 7.99, icon: "🔥", sub: "Therapeutic Muscular Heat" },
  { name: "Antiseptic Cream", category: "Pharmacy & Medicines", price: 4.19, icon: "🧴", sub: "Healing Wound Ointment" },
  { name: "Burn Relief Gel", category: "Pharmacy & Medicines", price: 4.89, icon: "🧊", sub: "Cooling Aloe Gel" },
  { name: "Medical Face Masks", category: "Pharmacy & Medicines", price: 6.99, icon: "😷", sub: "3-Ply Protective 50pk" },
  { name: "Surgical Gloves", category: "Pharmacy & Medicines", price: 7.49, icon: "🧤", sub: "Latex-Free Powderless 100pk" },

  // Blinkit Personal Care & Hygiene
  { name: "Dettol Antibacterial Liquid Handwash", category: "Personal Care", price: 1.29, icon: "🧼", sub: "Original Germ Protection Pump" },
  { name: "Dove Cream Beauty Bar Soap", category: "Personal Care", price: 0.85, icon: "🧼", sub: "1/4 Moisturizing Cream Bar" },
  { name: "Pears Pure & Gentle Soap", category: "Personal Care", price: 0.75, icon: "🧼", sub: "Glycerin Transparent Soap" },
  { name: "Head & Shoulders Anti-Dandruff Shampoo", category: "Personal Care", price: 2.49, icon: "🧴", sub: "Cool Menthol Formula" },
  { name: "Pantene Silky Smooth Conditioner", category: "Personal Care", price: 1.99, icon: "🧴", sub: "Pro-V Hair Nourishment" },
  { name: "Colgate MaxFresh Toothpaste 150g", category: "Personal Care", price: 1.20, icon: "🪥", sub: "Spicy Fresh Cooling Gel" },
  { name: "Sensodyne Rapid Relief Toothpaste", category: "Personal Care", price: 2.10, icon: "🪥", sub: "Sensitivity Relief Mint" },
  { name: "Oral-B UltraSoft Toothbrush", category: "Personal Care", price: 0.95, icon: "🪥", sub: "Gentle Gum Care Bristles" },
  { name: "Himalaya Purifying Neem Face Wash 100ml", category: "Personal Care", price: 1.49, icon: "🧴", sub: "Herbal Acne Clear" },
  { name: "Nivea Soft Light Moisturizing Cream", category: "Personal Care", price: 1.89, icon: "🧴", sub: "Non-Greasy Vitamin E Cream" },
  { name: "Vaseline Intensive Care Lotion 200ml", category: "Personal Care", price: 2.29, icon: "🧴", sub: "Deep Moisture Lotion" },
  { name: "Whisper Choice Sanitary Pads 20ct", category: "Personal Care", price: 1.65, icon: "🧻", sub: "Wings Leak Protection" },
  { name: "Wild Stone Code Body Spray", category: "Personal Care", price: 2.49, icon: "💨", sub: "No Gas Premium Fragrance" },
  { name: "Gillette Mach3 Turbo Razor", category: "Personal Care", price: 3.99, icon: "🪒", sub: "3-Blade Precision Razor" },
  { name: "Gillette Foaming Shaving Gel", category: "Personal Care", price: 1.85, icon: "🧴", sub: "Smooth Comfort Shave" },
  { name: "Shampoo", category: "Personal Care", price: 5.99, icon: "🧴", sub: "Hydrating Cleanse" },
  { name: "Hydrating Shampoo", category: "Personal Care", price: 6.49, icon: "🧴", sub: "Argan Oil Moisture" },
  { name: "Conditioner", category: "Personal Care", price: 5.99, icon: "🧴", sub: "Deep Moisture Care" },
  { name: "Deep Conditioner", category: "Personal Care", price: 6.49, icon: "🧴", sub: "Keratin Repair Cream" },
  { name: "Body Wash", category: "Personal Care", price: 4.49, icon: "🧼", sub: "Refreshing Botanical" },
  { name: "Moisturizing Body Wash", category: "Personal Care", price: 4.99, icon: "🧼", sub: "Shea Butter Smooth" },
  { name: "Soap", category: "Personal Care", price: 2.49, icon: "🧼", sub: "Gentle Cream Bar" },
  { name: "Cream Soap Bar", category: "Personal Care", price: 2.79, icon: "🧼", sub: "Nourishing 3-Pack" },
  { name: "Antibacterial Soap", category: "Personal Care", price: 2.99, icon: "🧼", sub: "Hygiene Shield Bar" },
  { name: "Toothpaste", category: "Personal Care", price: 3.49, icon: "🪥", sub: "Total Whitening Mint" },
  { name: "Whitening Toothpaste", category: "Personal Care", price: 3.99, icon: "🪥", sub: "Enamel Stain Protection" },
  { name: "Toothbrush", category: "Personal Care", price: 2.99, icon: "🪥", sub: "Soft Bristle 2-Pack" },
  { name: "Soft Toothbrush 2-Pack", category: "Personal Care", price: 3.29, icon: "🪥", sub: "Ergonomic Handle Soft" },
  { name: "Electric Toothbrush Head", category: "Personal Care", price: 9.99, icon: "🪥", sub: "Precision Floss Refills" },
  { name: "Mouthwash", category: "Personal Care", price: 4.99, icon: "🧪", sub: "Antiseptic Mint Rinse" },
  { name: "Antiseptic Mouthwash", category: "Personal Care", price: 5.49, icon: "🧪", sub: "24h Plaque Protection" },
  { name: "Face Wash", category: "Personal Care", price: 6.49, icon: "🧴", sub: "Gentle Facial Cleanse" },
  { name: "Gentle Face Wash", category: "Personal Care", price: 6.99, icon: "🧴", sub: "Salicylic Acid Cleanser" },
  { name: "Sunscreen", category: "Personal Care", price: 8.99, icon: "☀️", sub: "SPF 50+ Broad Spectrum" },
  { name: "SPF 50+ Sunscreen", category: "Personal Care", price: 9.49, icon: "☀️", sub: "Water Resistant Lotion" },
  { name: "After-Sun Lotion", category: "Personal Care", price: 5.99, icon: "🧴", sub: "Cooling Aloe Relief" },
  { name: "Deodorant", category: "Personal Care", price: 3.99, icon: "💨", sub: "48h Antiperspirant Stick" },
  { name: "48h Deodorant Stick", category: "Personal Care", price: 4.29, icon: "💨", sub: "Clean Fresh Scent" },
  { name: "Hand Soap", category: "Personal Care", price: 2.49, icon: "🧼", sub: "Foaming Antibacterial" },
  { name: "Foaming Hand Soap", category: "Personal Care", price: 2.99, icon: "🧼", sub: "Aloe Vera Pump" },
  { name: "Moisturizer", category: "Personal Care", price: 7.99, icon: "🧴", sub: "Daily Facial Cream" },
  { name: "Daily Moisturizer Cream", category: "Personal Care", price: 8.49, icon: "🧴", sub: "Hyaluronic Acid Glow" },
  { name: "Night Cream Anti-Aging", category: "Personal Care", price: 12.99, icon: "🌙", sub: "Retinol Repair Complex" },
  { name: "Lip Balm", category: "Personal Care", price: 1.99, icon: "💄", sub: "Soothing Moisture" },
  { name: "Lip Balm Moisture", category: "Personal Care", price: 2.29, icon: "💄", sub: "Beeswax Coconut Protection" },
  { name: "Tissues", category: "Personal Care", price: 2.29, icon: "🧻", sub: "3-Ply Soft Facial Box" },
  { name: "Soft Facial Tissues 3-Ply", category: "Personal Care", price: 2.49, icon: "🧻", sub: "Ultra Soft Cube Box" },
  { name: "Razor", category: "Personal Care", price: 5.49, icon: "🪒", sub: "Precision 3-Blade" },
  { name: "Precision 3-Blade Razor", category: "Personal Care", price: 6.99, icon: "🪒", sub: "Lubricating Strip Razor" },
  { name: "Shaving Cream Gel", category: "Personal Care", price: 3.89, icon: "🧴", sub: "Sensitive Skin Formula" },
  { name: "Cotton Swabs 300pk", category: "Personal Care", price: 2.49, icon: "🧹", sub: "Pure Cotton Tip Sticks" },
  { name: "Dental Floss Mint", category: "Personal Care", price: 1.99, icon: "🧵", sub: "Waxed Smooth Tape" },

  // Blinkit Home Cleaning & Household
  { name: "Vim Dishwash Bar Lemon 200g", category: "Household & Cleaning", price: 0.25, icon: "🧼", sub: "Tough Grease Removal Bar" },
  { name: "Vim Liquid Gel Lemon 500ml", category: "Household & Cleaning", price: 1.20, icon: "🧼", sub: "Lemon Power Dishwash Gel" },
  { name: "Surf Excel Matic Liquid Detergent 1L", category: "Household & Cleaning", price: 2.99, icon: "🧺", sub: "Front/Top Load Stain Removal" },
  { name: "Tide Plus Extra Power Powder 1kg", category: "Household & Cleaning", price: 1.49, icon: "🧺", sub: "Detergent Powder Jasmine Scent" },
  { name: "Ariel Matic Front Load Powder 1kg", category: "Household & Cleaning", price: 2.49, icon: "🧺", sub: "Tough Stain Fabric Clean" },
  { name: "Harpic Power Plus Toilet Cleaner 500ml", category: "Household & Cleaning", price: 1.15, icon: "🚽", sub: "10x Germ Kill Disinfectant" },
  { name: "Lizol Disinfectant Floor Cleaner 500ml", category: "Household & Cleaning", price: 1.25, icon: "🪣", sub: "Citrus Surface Sanitizer" },
  { name: "Colin Glass & Surface Cleaner Spray", category: "Household & Cleaning", price: 1.10, icon: "🪟", sub: "Shine Booster Spray" },
  { name: "Good Knight Gold Flash Mosquito Refill", category: "Household & Cleaning", price: 1.15, icon: "🦟", sub: "Liquid Vaporizer Machine Refill" },
  { name: "Scotch-Brite Scrub Pad 3 Pack", category: "Household & Cleaning", price: 0.45, icon: "🧽", sub: "Heavy Duty Scrub Sponge" },
  { name: "Eco Garbage Bags 30 Count", category: "Household & Cleaning", price: 1.20, icon: "🗑️", sub: "Biodegradable Trash Rolls" },
  { name: "Dish Soap", category: "Household & Cleaning", price: 2.99, icon: "🧼", sub: "Citrus Grease Cutting" },
  { name: "Dish Soap Citrus", category: "Household & Cleaning", price: 3.29, icon: "🧼", sub: "Ultra Degreasing Lemon" },
  { name: "Sponge", category: "Household & Cleaning", price: 1.99, icon: "🧽", sub: "Heavy Duty Scrub 3-Pack" },
  { name: "Heavy Duty Sponge 3pk", category: "Household & Cleaning", price: 2.29, icon: "🧽", sub: "Dual Sided Scrub Sponge" },
  { name: "Paper Towels", category: "Household & Cleaning", price: 4.99, icon: "🧻", sub: "2-Ply Absorbent Roll" },
  { name: "Absorbent Paper Towels 2pk", category: "Household & Cleaning", price: 5.49, icon: "🧻", sub: "Giant Select-A-Size" },
  { name: "Trash Bags", category: "Household & Cleaning", price: 5.99, icon: "🗑️", sub: "13 Gal Heavy Duty Drawstring" },
  { name: "Trash Bags 13 Gal", category: "Household & Cleaning", price: 6.49, icon: "🗑️", sub: "Flex-Tech Odor Shield" },
  { name: "Laundry Detergent", category: "Household & Cleaning", price: 9.99, icon: "🧺", sub: "Concentrated Fabric Clean" },
  { name: "Concentrated Laundry Detergent", category: "Household & Cleaning", price: 10.99, icon: "🧺", sub: "High Efficiency Liquid" },
  { name: "Fabric Softener", category: "Household & Cleaning", price: 4.49, icon: "🌸", sub: "Fresh Lavender Scent" },
  { name: "Fabric Softener Lavender", category: "Household & Cleaning", price: 4.99, icon: "🌸", sub: "Static Guard Conditioner" },
  { name: "Stain Remover Spray", category: "Household & Cleaning", price: 4.29, icon: "🧼", sub: "Oxy Power Spot Lift" },
  { name: "All-Purpose Cleaner", category: "Household & Cleaning", price: 3.99, icon: "🧹", sub: "Multi-Surface Spray" },
  { name: "Multi-Surface All Purpose Cleaner", category: "Household & Cleaning", price: 4.29, icon: "🧹", sub: "Antibacterial Spray" },
  { name: "Disinfectant Wipes", category: "Household & Cleaning", price: 4.29, icon: "🧻", sub: "99.9% Antibacterial Canister" },
  { name: "Disinfectant Wipes 99.9%", category: "Household & Cleaning", price: 4.79, icon: "🧻", sub: "Bleach Free Citrus Wipes" },
  { name: "Batteries", category: "Household & Cleaning", price: 6.99, icon: "🔋", sub: "AA Alkaline 8-Pack" },
  { name: "AA Batteries 8-Pack", category: "Household & Cleaning", price: 7.49, icon: "🔋", sub: "Long Lasting Power Cell" },
  { name: "AAA Batteries 8-Pack", category: "Household & Cleaning", price: 7.49, icon: "🔋", sub: "High Energy Power Cell" },
  { name: "Flashlight", category: "Household & Cleaning", price: 7.99, icon: "🔦", sub: "LED Emergency Torch" },
  { name: "LED Flashlight", category: "Household & Cleaning", price: 8.99, icon: "🔦", sub: "Tactical Aluminum Beam" },
  { name: "Glass Cleaner Spray", category: "Household & Cleaning", price: 3.49, icon: "🪟", sub: "Streak Free Ammonia Shield" },
  { name: "Toilet Bowl Cleaner", category: "Household & Cleaning", price: 3.19, icon: "🚽", sub: "Clinging Gel Disinfectant" },
  { name: "Floor Cleaning Liquid", category: "Household & Cleaning", price: 5.49, icon: "🪣", sub: "Pine Scent Hardwood Shine" },
  { name: "Air Freshener Spray", category: "Household & Cleaning", price: 2.99, icon: "🌫️", sub: "Ocean Breeze Mist" },
  { name: "Microfiber Cloths 4pk", category: "Household & Cleaning", price: 4.99, icon: "🧹", sub: "Lint Free Dust Wipes" },
  { name: "Scrub Brush Heavy Duty", category: "Household & Cleaning", price: 3.49, icon: "🧹", sub: "Stiff Bristle Handle Brush" },
  { name: "Bleach Disinfectant", category: "Household & Cleaning", price: 3.79, icon: "🧪", sub: "Concentrated White Bleach" },
  { name: "Rubber Cleaning Gloves", category: "Household & Cleaning", price: 2.49, icon: "🧤", sub: "Non-Slip Grip Large" },
  { name: "Kitchen Foil Paper", category: "Household & Cleaning", price: 4.19, icon: "📄", sub: "Heavy Duty Aluminum Roll" },
  { name: "Cling Wrap Plastic", category: "Household & Cleaning", price: 3.29, icon: "📦", sub: "Food Safe Seal Roll" },
  { name: "Dishwasher Pods", category: "Household & Cleaning", price: 8.99, icon: "🧼", sub: "Powerball Detergent 30ct" },

  // Blinkit Baby Care
  { name: "Pampers All Round Protection Pants (M) 34ct", category: "Baby Care", price: 6.99, icon: "👶", sub: "Anti-Rash Diaper Pants" },
  { name: "Huggies Wonder Pants (L) 30ct", category: "Baby Care", price: 6.49, icon: "👶", sub: "Bubble Bed Comfort Diapers" },
  { name: "Himalaya Gentle Baby Wipes 72ct", category: "Baby Care", price: 1.99, icon: "🧻", sub: "Aloe Vera Soft Wet Wipes" },
  { name: "Nestle Cerelac Wheat Apple 300g", category: "Baby Care", price: 2.89, icon: "🥣", sub: "Complementary Baby Cereal" },
  { name: "Johnson's Baby Soap 75g", category: "Baby Care", price: 0.65, icon: "🧼", sub: "Mild Skin Moisture Soap" },
  { name: "Johnson's Baby Lotion 200ml", category: "Baby Care", price: 2.19, icon: "🧴", sub: "Nourishing Baby Body Milk" },
  { name: "Infant Milk Formula", category: "Baby Care", price: 24.99, icon: "🍼", sub: "Stage 1 DHA Nutrition" },
  { name: "Newborn Diapers Pack", category: "Baby Care", price: 18.99, icon: "👶", sub: "Ultra Leak Guard 32ct" },
  { name: "Sensitive Baby Wipes", category: "Baby Care", price: 5.49, icon: "🧻", sub: "99% Water Hypoallergenic" },
  { name: "Baby Moisturizing Lotion", category: "Baby Care", price: 6.99, icon: "🧴", sub: "Calming Lavender Skin" },
  { name: "Gentle Baby Shampoo", category: "Baby Care", price: 5.99, icon: "🧼", sub: "Tear-Free Chamomile" },
  { name: "Teething Relief Gel", category: "Baby Care", price: 4.99, icon: "🦷", sub: "Soothing Gum Ointment" },
  { name: "Organic Baby Food Jars", category: "Baby Care", price: 2.19, icon: "🫙", sub: "Pureed Apple Pear Purée" },
  { name: "Silicone Pacifier 2pk", category: "Baby Care", price: 6.49, icon: "👶", sub: "Orthodontic BPA-Free" },
  { name: "Anti-Colic Baby Bottle", category: "Baby Care", price: 8.99, icon: "🍼", sub: "Natural Latch 9oz" },
  { name: "Baby Powder Talc-Free", category: "Baby Care", price: 4.29, icon: "✨", sub: "Pure Cornstarch Comfort" },
  { name: "Baby Bath Wash", category: "Baby Care", price: 6.29, icon: "🛁", sub: "Soothing Head-To-Toe" },
  { name: "Toddler Snack Puffs", category: "Baby Care", price: 3.49, icon: "🌾", sub: "Banana Sweet Potato" },
  { name: "Diaper Rash Ointment", category: "Baby Care", price: 5.99, icon: "🧴", sub: "Zinc Oxide Skin Barrier" },
  { name: "Waterproof Baby Bibs", category: "Baby Care", price: 7.99, icon: "👶", sub: "Soft Silicone Catch Tray" },

  // Blinkit Pet Care
  { name: "Pedigree Adult Chicken & Rice Dog Food 1.2kg", category: "Pet Supplies", price: 3.49, icon: "🐶", sub: "Complete Adult Dry Food" },
  { name: "Whiskas Ocean Fish Wet Cat Food 85g", category: "Pet Supplies", price: 0.60, icon: "🐱", sub: "Gravy Cat Pouch" },
  { name: "Drools Focus Adult Dog Food 1kg", category: "Pet Supplies", price: 3.99, icon: "🐶", sub: "Super Premium Dog Food" },
  { name: "Meat Up Chicken Biscuits Dog Treats", category: "Pet Supplies", price: 1.49, icon: "🦴", sub: "Crunchy Oven Baked Biscuits" },
  { name: "Premium Dry Dog Food", category: "Pet Supplies", price: 22.99, icon: "🐶", sub: "Real Chicken & Brown Rice" },
  { name: "Gourmet Wet Cat Food", category: "Pet Supplies", price: 1.49, icon: "🐱", sub: "Salmon Pate Can 3oz" },
  { name: "Crunchy Dog Treats", category: "Pet Supplies", price: 4.99, icon: "🦴", sub: "Bacon Flavored Biscuits" },
  { name: "Tuna Cat Treats", category: "Pet Supplies", price: 3.29, icon: "🐟", sub: "Freeze Dried Salmon Bites" },
  { name: "Clumping Cat Litter 10lb", category: "Pet Supplies", price: 11.99, icon: "🐾", sub: "Odor Lock Charcoal" },
  { name: "Interactive Chew Toy", category: "Pet Supplies", price: 7.99, icon: "🎾", sub: "Durable Rubber Bone" },
  { name: "Rubber Fetch Ball", category: "Pet Supplies", price: 3.99, icon: "⚾", sub: "High Bounce Tennis Ball" },
  { name: "Pet Odor Shampoo", category: "Pet Supplies", price: 8.49, icon: "🧼", sub: "Deodorizing Oatmeal Wash" },
  { name: "Pet Flea & Tick Comb", category: "Pet Supplies", price: 4.99, icon: "🪮", sub: "Fine Tooth Grooming Pin" },
  { name: "Retractable Dog Leash", category: "Pet Supplies", price: 13.99, icon: "🦮", sub: "16ft Nylon Tape Grip" },
  { name: "Stainless Pet Bowl", category: "Pet Supplies", price: 5.99, icon: "🥣", sub: "Non-Tip Rubber Base" },
  { name: "Catnip Spray Organic", category: "Pet Supplies", price: 6.49, icon: "🌿", sub: "Concentrated Toy Refresher" },
  { name: "Dog Waste Bags 120pk", category: "Pet Supplies", price: 6.99, icon: "🗑️", sub: "Unscented Leakproof Rolls" },

  // Blinkit Paan Corner, Electricals & Stationery
  { name: "Duracell Ultra AA Alkaline Batteries 4ct", category: "Stationery", price: 2.49, icon: "🔋", sub: "Ultra Power Battery Cells" },
  { name: "Classmate Pulse Notebook 140 Pages", category: "Stationery", price: 0.95, icon: "📓", sub: "Spiral Bound Single Subject" },
  { name: "Fevikwik Instant Adhesive Gel", category: "Stationery", price: 0.15, icon: "🧪", sub: "One Drop Instant Bond" },
  { name: "Pilot V7 Hi-Tecpoint Pen", category: "Stationery", price: 1.20, icon: "🖊️", sub: "Precision Liquid Ink Pen" },
  { name: "Anchor 3-Pin Surge Protector Cord", category: "Stationery", price: 4.49, icon: "🔌", sub: "Heavy Duty Extension Board" },
  { name: "Spiral A5 Notebook", category: "Stationery", price: 3.99, icon: "📓", sub: "200 Pages Ruled Paper" },
  { name: "Gel Ink Pens 5pk", category: "Stationery", price: 4.99, icon: "🖊️", sub: "0.5mm Smooth Black Ink" },
  { name: "Pastel Sticky Notes", category: "Stationery", price: 2.99, icon: "📝", sub: "3x3 Color Pad 400ct" },
  { name: "Fluorescent Highlighters", category: "Stationery", price: 3.49, icon: "🖍️", sub: "Chisel Tip 4-Pack" },
  { name: "Heavy Duty Stapler", category: "Stationery", price: 8.99, icon: "📎", sub: "Includes 1000 Staples" },
  { name: "Paper Clips 100pk", category: "Stationery", price: 1.49, icon: "🧷", sub: "Vinyl Coated Metallic" },
  { name: "Eraser Pack", category: "Stationery", price: 1.99, icon: "✏️", sub: "Soft Polymer Block 3ct" },
  { name: "Stainless Scissors", category: "Stationery", price: 4.49, icon: "✂️", sub: "Precision Comfort Grip" },
  { name: "3-Ring Binder", category: "Stationery", price: 5.99, icon: "📁", sub: "1-Inch View Poly Binder" },
  { name: "Solar Calculator", category: "Stationery", price: 7.99, icon: "🔢", sub: "8-Digit Desktop Screen" },
  { name: "White Envelopes 50pk", category: "Stationery", price: 2.99, icon: "✉️", sub: "Self-Seal Security Tint" },
  { name: "Desk Wire Organizer", category: "Stationery", price: 9.99, icon: "🗄️", sub: "Mesh Metal Document Tray" },
  { name: "Ruler 12 Inch", category: "Stationery", price: 1.29, icon: "📏", sub: "Clear Acrylic Dual Scale" },
  { name: "Permanent Markers 4pk", category: "Stationery", price: 4.29, icon: "🖊️", sub: "Fine Point Waterproof" },
  { name: "Glue Stick 3pk", category: "Stationery", price: 2.49, icon: "🧪", sub: "Washable Purple Dries Clear" },

  // Frozen Foods & Ice Creams
  { name: "Kwality Wall's Vanilla Ice Cream 700ml", category: "Frozen Foods", price: 2.50, icon: "🍦", sub: "Rich Creamy Vanilla Tub" },
  { name: "Amul Real Milk Dark Chocolate Ice Cream 1L", category: "Frozen Foods", price: 3.20, icon: "🍨", sub: "Rich Cocoa Premium Tub" },
  { name: "Amul Butterscotch Ice Cream Tub 1L", category: "Frozen Foods", price: 3.10, icon: "🍨", sub: "Crunchy Nutty Butterscotch" },
  { name: "Cornetto Double Chocolate Cone 4pk", category: "Frozen Foods", price: 2.80, icon: "🍦", sub: "Crispy Cone Choco Disc" },
  { name: "McCain French Fries 750g", category: "Frozen Foods", price: 2.40, icon: "🍟", sub: "Crispy Potato Finger Chips" },
  { name: "McCain Veggie Nuggets 400g", category: "Frozen Foods", price: 1.95, icon: "🧆", sub: "Golden Crunchy Veggie Bites" },
  { name: "McCain Potato Smileys 450g", category: "Frozen Foods", price: 2.10, icon: "🥔", sub: "Fun Seasoned Potato Shapes" },
  { name: "Amul Frozen Green Peas 1kg", category: "Frozen Foods", price: 1.80, icon: "🫛", sub: "Sweet Tender Green Peas" },
  { name: "Godrej Yummiez Chicken Nuggets 500g", category: "Frozen Foods", price: 3.99, icon: "🍗", sub: "Juicy Breaded Chicken Bites" },
  { name: "Frozen Sweet Corn 500g", category: "Frozen Foods", price: 1.50, icon: "🌽", sub: "Farm Fresh Frozen Corn Kernels" },
  { name: "Frozen Steamed Veg Momos 20pk", category: "Frozen Foods", price: 2.99, icon: "🥟", sub: "Thin Crust Vegetable Dumplings" },
  { name: "Frozen Jalapeno Cheese Balls 300g", category: "Frozen Foods", price: 2.85, icon: "🧆", sub: "Spicy Molten Cheese Bites" },
  { name: "Ice Cream Sundae Chocolate Tub 500ml", category: "Frozen Foods", price: 2.99, icon: "🍨", sub: "Fudge Ripple Sundae" },
  { name: "Gelato Dark Chocolate Hazelnut 500ml", category: "Frozen Foods", price: 4.49, icon: "🍨", sub: "Italian Gourmet Gelato" },
  { name: "Frozen Butter Waffles 6pk", category: "Frozen Foods", price: 3.20, icon: "🧇", sub: "Toaster Ready Belgian Waffles" },
  { name: "Frozen Potato Hash Browns 400g", category: "Frozen Foods", price: 2.30, icon: "🥔", sub: "Crispy Breakfast Hash Patties" },
  { name: "Frozen Cheese Garlic Bread 250g", category: "Frozen Foods", price: 2.10, icon: "🥖", sub: "Bake at Home Mozzarella Toast" },
  { name: "Frozen Margherita Pizza 350g", category: "Frozen Foods", price: 3.80, icon: "🍕", sub: "Classic Tomato Cheese Crust" },
  { name: "Frozen Cocktail Samosa 12pk", category: "Frozen Foods", price: 1.90, icon: "🥟", sub: "Crispy Spiced Potato Pastry" },
  { name: "Frozen Veg Spring Rolls 10pk", category: "Frozen Foods", price: 2.45, icon: "🌯", sub: "Crispy Asian Vegetable Rolls" },
  { name: "Frozen Paneer Tikka Kebabs 300g", category: "Frozen Foods", price: 3.50, icon: "🍢", sub: "Tandoori Spiced Cottage Cheese" },
  { name: "Sumeru Frozen Paratha 4 Pack", category: "Frozen Foods", price: 1.70, icon: "🫓", sub: "Flaky Layered Indian Flatbread" },
  { name: "Sumeru Frozen Malabar Parota 5pk", category: "Frozen Foods", price: 1.99, icon: "🫓", sub: "South Indian Soft Layered Parota" },
  { name: "Baskin Robbins Mississippi Mud 450ml", category: "Frozen Foods", price: 4.99, icon: "🍨", sub: "Fudge Brownie Ice Cream" },
  { name: "Havmor Wild Berry Ice Cream 1L", category: "Frozen Foods", price: 2.95, icon: "🍨", sub: "Real Fruit Berry Swirl Tub" },
  { name: "London Dairy Premium Vanilla 500ml", category: "Frozen Foods", price: 5.49, icon: "🍨", sub: "Gourmet Bourbon Vanilla" },
  { name: "Kwality Wall's Feast Choco Bar 4pk", category: "Frozen Foods", price: 2.60, icon: "🍫", sub: "Choco Crunch Coating Bar" },
  { name: "Amul Cassatta Ice Cream Slice 150ml", category: "Frozen Foods", price: 1.25, icon: "🍰", sub: "Multi-Layered Sponge Ice Cake" },
  { name: "Frozen Sweet Potato Fries 400g", category: "Frozen Foods", price: 2.90, icon: "🍠", sub: "Crispy Seasoned Sweet Potato" },
  { name: "Frozen Spinach & Cheese Bites 300g", category: "Frozen Foods", price: 2.75, icon: "🧆", sub: "Spinach Ricotta Melt Bites" },

  // Electronics & Tech Accessories
  { name: "boAt BassHeads 100 Wired Earphones", category: "Electronics", price: 4.99, icon: "🎧", sub: "In-Ear Super Extra Bass Headphones" },
  { name: "Portronics Type-C Fast Charging Cable 1.5m", category: "Electronics", price: 2.49, icon: "🔌", sub: "Braided 3A Fast Charging Cord" },
  { name: "SanDisk 64GB MicroSDXC Class 10 Card", category: "Electronics", price: 6.99, icon: "💾", sub: "140MB/s Memory Expansion Card" },
  { name: "Mi 10000mAh Power Bank 3i", category: "Electronics", price: 12.99, icon: "🔋", sub: "18W Fast Dual Output Powerbank" },
  { name: "Ambrane iPhone Lightning Cable 1m", category: "Electronics", price: 3.49, icon: "🔌", sub: "MFi Certified Braided Cable" },
  { name: "TP-Link 150Mbps Wi-Fi Nano USB Adapter", category: "Electronics", price: 7.49, icon: "📶", sub: "Mini Wireless Dongle for PC" },
  { name: "Syska 12W Emergency LED Bulb", category: "Electronics", price: 3.99, icon: "💡", sub: "Inbuilt Battery Backup Bulb" },
  { name: "Duracell AAA Alkaline Batteries 4ct", category: "Electronics", price: 2.49, icon: "🔋", sub: "Long Lasting Remote Batteries" },
  { name: "boAt Wave Call Bluetooth Smartwatch", category: "Electronics", price: 18.99, icon: "⌚", sub: "1.69\" HD Display Calling Watch" },
  { name: "USB-C 20W Fast Charger Adapter", category: "Electronics", price: 8.99, icon: "🔌", sub: "PD Power Delivery Adapter" },
  { name: "Aux Cable 3.5mm Gold Plated 1.5m", category: "Electronics", price: 1.99, icon: "🎙️", sub: "Audio Cable for Car & Speaker" },
  { name: "Wireless Ergonomic Mouse 2.4GHz", category: "Electronics", price: 6.49, icon: "🖱️", sub: "Silent Click Optical Mouse" },
  { name: "Universal Laptop Keyboard Cover", category: "Electronics", price: 1.49, icon: "⌨️", sub: "Silicone Dust & Water Shield" },
  { name: "Type-C to USB 3.0 OTG Adapter", category: "Electronics", price: 1.29, icon: "🔌", sub: "Fast Data Transfer Converter" },
  { name: "Cable Organizer Clips 6 Pack", category: "Electronics", price: 1.99, icon: "📎", sub: "Desktop Cable Management Holder" },
  { name: "Desk Cell Phone Stand Holder", category: "Electronics", price: 3.49, icon: "📱", sub: "Adjustable Aluminum Phone Dock" },
  { name: "Screen Cleaner Spray Kit 100ml", category: "Electronics", price: 2.99, icon: "🧽", sub: "Anti-Static Fluid with Microfiber" },
  { name: "Earphone Zipper Hard Case Pouch", category: "Electronics", price: 1.79, icon: "👝", sub: "Shockproof Storage Case" },
  { name: "HDMI 2.0 4K Cable 2 Meters", category: "Electronics", price: 4.29, icon: "🖥️", sub: "Braided High Speed Audio Video" },
  { name: "Surge Protector Extension Board 4-Socket", category: "Electronics", price: 6.99, icon: "🔌", sub: "2m Cord Spike Guard Board" },
  { name: "Noise ColorFit Pulse Smartwatch", category: "Electronics", price: 19.99, icon: "⌚", sub: "SpO2 & Heart Rate Tracker" },
  { name: "Realme Buds 2 Wired Earphones", category: "Electronics", price: 5.99, icon: "🎧", sub: "11.2mm Bass Boost Driver" },
  { name: "SanDisk 32GB USB 3.0 Pen Drive", category: "Electronics", price: 4.49, icon: "💽", sub: "High Speed Flash Memory Stick" },
  { name: "Zebronics Wireless Bluetooth Speaker", category: "Electronics", price: 9.99, icon: "🔊", sub: "Portable Speaker with FM & TF" },
  { name: "Syska 9W Cool Day LED Bulbs 2 Pack", category: "Electronics", price: 2.49, icon: "💡", sub: "Energy Saver B22 LED Light" },
  { name: "Logitech K120 Wired Keyboard", category: "Electronics", price: 8.99, icon: "⌨️", sub: "Spill-Resistant Full Size USB" },
  { name: "Ambrane 3-in-1 Multi USB Charging Cable", category: "Electronics", price: 3.99, icon: "🔌", sub: "Type-C, Micro & Lightning Cord" },
  { name: "Portronics Car Fast Charger Dual USB", category: "Electronics", price: 4.29, icon: "🚗", sub: "3.1A Fast Auto Adapter" },
  { name: "Webcam Privacy Cover Sliders 3 Pack", category: "Electronics", price: 1.49, icon: "📷", sub: "Ultra-Thin Laptop Camera Shield" },
  { name: "Magnetic Phone Holder for Car Mount", category: "Electronics", price: 3.49, icon: "🚗", sub: "Air Vent Smartphone Magnet" },

  // Home & Kitchen Accessories
  { name: "Milton Thermosteel Water Bottle 750ml", category: "Home & Kitchen", price: 7.99, icon: "🧴", sub: "24 Hours Hot & Cold Flask" },
  { name: "Borosil Glass Storage Container 400ml", category: "Home & Kitchen", price: 4.49, icon: "🫙", sub: "Microwave Safe Air-Tight Glass" },
  { name: "Tupperware Modular Bowl 1 Litre", category: "Home & Kitchen", price: 5.20, icon: "🥣", sub: "BPA-Free Food Storage Bowl" },
  { name: "Solimo Plastic Kitchen Jar Set 6 Pack", category: "Home & Kitchen", price: 6.99, icon: "🫙", sub: "Clear Grocery Storage Containers" },
  { name: "Chefline Non-Stick Frying Pan 24cm", category: "Home & Kitchen", price: 8.49, icon: "🍳", sub: "Induction Base Fry Pan" },
  { name: "Pigeon Stainless Steel Gas Lighter", category: "Home & Kitchen", price: 1.20, icon: "🔥", sub: "Durable Spark Gas Stove Igniter" },
  { name: "Wonderchef Outer Lid Pressure Cooker 3L", category: "Home & Kitchen", price: 14.99, icon: "🍲", sub: "Aluminum Quick Cooking Pot" },
  { name: "Prestige Induction Heat Cushion Pad", category: "Home & Kitchen", price: 2.10, icon: "🍳", sub: "Silicone Heat Resistant Mat" },
  { name: "Kitchen Counter Dish Drying Rack", category: "Home & Kitchen", price: 9.99, icon: "🍽️", sub: "Drainer Tray Organizer Rack" },
  { name: "Silicone Cooking Spatula & Brush 2pc", category: "Home & Kitchen", price: 2.49, icon: "🥖", sub: "Heat Resistant Baking Utensils" },
  { name: "Stainless Steel Tea Strainer Channi", category: "Home & Kitchen", price: 0.99, icon: "☕", sub: "Fine Mesh Chai Filter" },
  { name: "Handy Kitchen Vegetable Chopper 500ml", category: "Home & Kitchen", price: 4.20, icon: "🪓", sub: "Pull Cord Manual Chopper" },
  { name: "Clear Glass Coffee Mugs 2 Pack", category: "Home & Kitchen", price: 3.99, icon: "☕", sub: "300ml Heat Resistant Cups" },
  { name: "Silicone Ice Cube Trays 2 Pack", category: "Home & Kitchen", price: 3.49, icon: "🧊", sub: "Easy Release Flexible Trays" },
  { name: "Cotton Unisex Kitchen Apron", category: "Home & Kitchen", price: 3.20, icon: "🩱", sub: "Adjustable Neck Pocket Apron" },
  { name: "Microfiber Cleaning Towels 4 Pack", category: "Home & Kitchen", price: 3.99, icon: "🧽", sub: "Ultra Absorbent Lint Free Cloth" },
  { name: "Stainless Steel Tiffin Box 3 Tier", category: "Home & Kitchen", price: 7.49, icon: "🍱", sub: "Leak-Proof Lunch Carrier" },
  { name: "Glass Salt & Pepper Shakers Pair", category: "Home & Kitchen", price: 2.29, icon: "🧂", sub: "Stainless Cap Spice Dispenser" },
  { name: "Stainless Steel Heavy Can Opener", category: "Home & Kitchen", price: 3.89, icon: "🥫", sub: "Smooth Edge Manual Opener" },
  { name: "Freshwrap Aluminum Food Foil 72m", category: "Home & Kitchen", price: 3.99, icon: "🪞", sub: "Food Grade Wrapping Foil" },
  { name: "Oddy Uniwrap Food Paper 20m", category: "Home & Kitchen", price: 2.49, icon: "📜", sub: "Non-Stick Baking & Wrap Paper" },
  { name: "Solimo Stainless Steel Cutlery Set 24pc", category: "Home & Kitchen", price: 11.99, icon: "🍴", sub: "Spoons, Forks & Butter Knives" },
  { name: "Cello Butterflow Plastic Water Bottles 3pk", category: "Home & Kitchen", price: 3.49, icon: "🥛", sub: "BPA Free Fridge Bottles" },
  { name: "Wonderchef Nutri-Blend Mixer Grinder Jar", category: "Home & Kitchen", price: 16.99, icon: "🥤", sub: "High Speed Smoothie Maker" },
  { name: "Steel Potato Masher & Pav Bhaji Press", category: "Home & Kitchen", price: 1.60, icon: "🥔", sub: "Heavy Duty Kitchen Press" },
  { name: "Wooden Cutting Chopping Board", category: "Home & Kitchen", price: 4.99, icon: "🪵", sub: "Natural Bamboo Prep Board" },
  { name: "Stainless Steel Lemon Squeezor Press", category: "Home & Kitchen", price: 1.80, icon: "🍋", sub: "Heavy Duty Juice Extractor" },
  { name: "Glass Oil Dispenser Bottle 500ml", category: "Home & Kitchen", price: 3.20, icon: "🫙", sub: "No Drip Pourer Spout Jar" },
  { name: "Stainless Steel Kitchen Scissors", category: "Home & Kitchen", price: 2.95, icon: "✂️", sub: "Poultry & Herb Shears" },
  { name: "Silicone Oven Mitts Heat Gloves Pair", category: "Home & Kitchen", price: 4.49, icon: "🧤", sub: "Non-Slip Baking Hand Protectors" },

  // Organic & Health Supplements
  { name: "Nutrabay Pure Whey Protein Isolate 1kg", category: "Health Supplements", price: 28.99, icon: "🥤", sub: "Unflavored Clean Protein" },
  { name: "MuscleBlaze Biozyme Whey Protein 1kg", category: "Health Supplements", price: 31.99, icon: "🥤", sub: "Rich Milk Chocolate Blend" },
  { name: "Organic India Ashwagandha 60 Capsules", category: "Health Supplements", price: 4.49, icon: "🌿", sub: "Stress Relief Herbal Adaptogen" },
  { name: "Kapiva Organic Apple Cider Vinegar 500ml", category: "Health Supplements", price: 3.99, icon: "🫙", sub: "With Mother Vinegar Tonic" },
  { name: "Dabur Special Chyawanprash 1kg", category: "Health Supplements", price: 4.80, icon: "🍯", sub: "Immunity Booster Paste" },
  { name: "Tata GoFit Plant Protein Powder 500g", category: "Health Supplements", price: 14.99, icon: "🌱", sub: "Pea & Brown Rice Protein" },
  { name: "Fast&Up Charge Vitamin C 20 Tablets", category: "Health Supplements", price: 3.49, icon: "🍊", sub: "Effervescent Zinc Immunity Drink" },
  { name: "Himalayan Organics Plant Multivitamin 60ct", category: "Health Supplements", price: 6.99, icon: "💊", sub: "Essential Daily Micronutrients" },
  { name: "Herbalife Formula 1 Shake Mix 500g", category: "Health Supplements", price: 22.99, icon: "🥤", sub: "Dutch Chocolate Meal Replacement" },
  { name: "Raw Organic Chia Seeds 250g", category: "Health Supplements", price: 2.49, icon: "🌱", sub: "Omega-3 & Fiber Superfood" },
  { name: "Raw Pumpkin Seeds 250g", category: "Health Supplements", price: 2.99, icon: "🎃", sub: "Zinc & Protein Healthy Snack" },
  { name: "Organic Roasted Flax Seeds 250g", category: "Health Supplements", price: 1.99, icon: "🌾", sub: "Crunchy Fiber Seed Mix" },
  { name: "Pintola All-Natural Peanut Butter 1kg", category: "Health Supplements", price: 5.99, icon: "🥜", sub: "100% Unsweetened Crunchy" },
  { name: "Bagrry's Rolled Oats Whole Grain 1kg", category: "Health Supplements", price: 3.20, icon: "🥣", sub: "High Fiber Breakfast Oats" },
  { name: "Apple Cider Vinegar Gummies 60ct", category: "Health Supplements", price: 7.99, icon: "🍬", sub: "Gut Health Detox Gummies" },
  { name: "Marine Collagen Peptides Powder 250g", category: "Health Supplements", price: 16.99, icon: "✨", sub: "Skin & Hair Hydrolyzed Protein" },
  { name: "Organic Psyllium Husk Isabgol 200g", category: "Health Supplements", price: 2.80, icon: "🌾", sub: "Natural Dietary Fiber Powder" },
  { name: "Pure Organic Spirulina Tablets 100ct", category: "Health Supplements", price: 4.99, icon: "🟢", sub: "Superfood Algae Protein" },
  { name: "Green Coffee Beans Extract 250g", category: "Health Supplements", price: 3.49, icon: "☕", sub: "Metabolism Weight Support" },
  { name: "Electrolyte Hydration Packets 10ct", category: "Health Supplements", price: 2.99, icon: "⚡", sub: "Instant Energy Rehydration" },
  { name: "Organic Triphala Powder 200g", category: "Health Supplements", price: 2.20, icon: "🌿", sub: "Ayurvedic Digestion Cleanse" },
  { name: "Biotin 10000mcg Hair Gummies 60ct", category: "Health Supplements", price: 6.49, icon: "🍓", sub: "Nails & Hair Growth Gummies" },
  { name: "Melatonin 5mg Sleep Aid 30 Strips", category: "Health Supplements", price: 3.99, icon: "🌙", sub: "Fast Dissolve Restful Sleep" },
  { name: "Pure Shilajit Resin Gold 20g", category: "Health Supplements", price: 11.99, icon: "🪨", sub: "Fulvic Acid Energy Stamina" },
  { name: "Organic Wheatgrass Powder 100g", category: "Health Supplements", price: 3.10, icon: "🌱", sub: "Detoxifying Green Juice" },

  // Gourmet, World Foods & Fine Foods
  { name: "Nutella Hazelnut Cocoa Spread 350g", category: "Gourmet Foods", price: 4.99, icon: "🫙", sub: "Creamy Italian Cocoa Spread" },
  { name: "Ferrero Rocher Moments 12 Pack", category: "Gourmet Foods", price: 3.99, icon: "🍫", sub: "Crispy Premium Hazelnut Praline" },
  { name: "Hershey's Chocolate Syrup 623g", category: "Gourmet Foods", price: 3.20, icon: "🍼", sub: "Classic Chocolate Topping" },
  { name: "Lindt Excellence 85% Dark Chocolate 100g", category: "Gourmet Foods", price: 3.80, icon: "🍫", sub: "Swiss Intense Dark Cocoa" },
  { name: "Heinz Tomato Ketchup Glass Bottle 570g", category: "Gourmet Foods", price: 2.60, icon: "🍅", sub: "Classic Rich American Sauce" },
  { name: "Tabasco Original Red Pepper Sauce 60ml", category: "Gourmet Foods", price: 2.99, icon: "🌶️", sub: "Aged Pepper Hot Sauce" },
  { name: "Barilla Penne Rigate Pasta 500g", category: "Gourmet Foods", price: 2.20, icon: "🍝", sub: "Durum Wheat Italian Pasta" },
  { name: "Del Monte Sliced Green Olives 340g", category: "Gourmet Foods", price: 2.49, icon: "🫒", sub: "Spanish Pitted Salad Olives" },
  { name: "La Costeña Sliced Jalapeño Peppers 220g", category: "Gourmet Foods", price: 1.99, icon: "🌶️", sub: "Pickled Mexican Jalapeños" },
  { name: "Kikkoman Naturally Brewed Soy Sauce 250ml", category: "Gourmet Foods", price: 3.49, icon: "🍶", sub: "Authentic Japanese Soy Sauce" },
  { name: "Huy Fong Sriracha Hot Chili Sauce 250ml", category: "Gourmet Foods", price: 3.80, icon: "🐓", sub: "Famous Rooster Chili Sauce" },
  { name: "Real Thai Red Curry Paste 200g", category: "Gourmet Foods", price: 2.30, icon: "🍲", sub: "Authentic Thai Cooking Paste" },
  { name: "Thai Coconut Milk Can 400ml", category: "Gourmet Foods", price: 1.85, icon: "🥥", sub: "Rich Creamy Curry Milk" },
  { name: "Dried Shiitake Mushrooms 100g", category: "Gourmet Foods", price: 4.49, icon: "🍄", sub: "Umami Asian Cooking Shrooms" },
  { name: "S&B Wasabi Paste Tube 43g", category: "Gourmet Foods", price: 2.10, icon: "🟢", sub: "Spicy Japanese Horseradish" },
  { name: "Nori Roasted Seaweed Sheets 10 Pack", category: "Gourmet Foods", price: 2.99, icon: "🍱", sub: "Sushi Roll Wrapping Sheets" },
  { name: "Balsamic Vinegar of Modena 250ml", category: "Gourmet Foods", price: 4.29, icon: "🍾", sub: "Aged Italian Salad Dressing" },
  { name: "Borges Extra Virgin Olive Oil 1L", category: "Gourmet Foods", price: 11.99, icon: "🫒", sub: "Cold Pressed Spanish Olive Oil" },
  { name: "Truffle Infused Olive Oil 100ml", category: "Gourmet Foods", price: 8.99, icon: "🍾", sub: "Black Truffle Flavored Oil" },
  { name: "Maille Dijon Original French Mustard 200g", category: "Gourmet Foods", price: 3.49, icon: "🫙", sub: "Classic Fine Grain Mustard" },
  { name: "Lotus Biscoff Caramelized Biscuits 250g", category: "Gourmet Foods", price: 3.99, icon: "🍪", sub: "Belgian Speculoos Cookies" },
  { name: "Lotus Biscoff Cookie Butter Spread 400g", category: "Gourmet Foods", price: 6.49, icon: "🫙", sub: "Crunchy Biscuit Spread Jar" },
  { name: "Monin Vanilla Coffee Syrup 250ml", category: "Gourmet Foods", price: 4.80, icon: "☕", sub: "Gourmet French Flavor Syrup" },
  { name: "Twinings English Breakfast Tea 25 Bags", category: "Gourmet Foods", price: 3.20, icon: "☕", sub: "Classic Black Blend Bags" },
  { name: "Davidoff Rich Aroma Instant Coffee 100g", category: "Gourmet Foods", price: 7.99, icon: "☕", sub: "100% Arabica Premium Jar" },

  // Gardening, Hardware & Home Repair
  { name: "Fevistick Non-Messy Glue Stick 15g", category: "Hardware & Home", price: 0.40, icon: "🧪", sub: "Paper & Craft Adhesive Stick" },
  { name: "M-Seal Multi-Purpose Epoxy Compound 100g", category: "Hardware & Home", price: 0.60, icon: "🪨", sub: "Pipe Leak Sealant Clay" },
  { name: "3M Scotch Double Sided Foam Tape", category: "Hardware & Home", price: 1.80, icon: "📼", sub: "Heavy Duty Mounting Tape" },
  { name: "Stanley Utility Snap-Off Cutter Knife", category: "Hardware & Home", price: 1.49, icon: "🔪", sub: "Box Opener Precision Blade" },
  { name: "Asian Paints TruCare Masking Tape 24mm", category: "Hardware & Home", price: 0.95, icon: "📼", sub: "Easy Peel Painter's Tape" },
  { name: "Faucet Tap Repair Rubber Washers 10pk", category: "Hardware & Home", price: 0.80, icon: "🚰", sub: "Drip Stopper Sealing Rings" },
  { name: "WD-40 Multi-Use Rust Spray 100ml", category: "Hardware & Home", price: 2.99, icon: "⚙️", sub: "Lubricant & Rust Remover" },
  { name: "Garden Hand Trowel Digger Shovel", category: "Hardware & Home", price: 1.99, icon: "🪴", sub: "Heavy Metal Plant Digger" },
  { name: "Plant Food Fertilizer Sticks 20 Pack", category: "Hardware & Home", price: 2.20, icon: "🌱", sub: "Slow Release Indoor Plant Feeder" },
  { name: "Organic Indoor Plant Potting Soil 2kg", category: "Hardware & Home", price: 2.80, icon: "🪴", sub: "Enriched Coco Peat Soil Mix" },
  { name: "Water Spray Bottle Pump 1 Litre", category: "Hardware & Home", price: 2.49, icon: "🚿", sub: "Garden Plant Mister Sprayer" },
  { name: "Rubber Door Stopper Wedge 2 Pack", category: "Hardware & Home", price: 1.20, icon: "🚪", sub: "Non-Slip Floor Door Holder" },
  { name: "Nylon Cable Ties 100 Pack Black", category: "Hardware & Home", price: 1.49, icon: "🔗", sub: "Self-Locking Wire Ties" },
  { name: "Picture Wall Hanging Nails Assortment 50pc", category: "Hardware & Home", price: 1.99, icon: "🔨", sub: "Hardened Steel Frame Hooks" },
  { name: "Rechargeable High Beam LED Torch Light", category: "Hardware & Home", price: 4.99, icon: "🔦", sub: "Emergency Flashlight Searchlight" },
  { name: "Furniture Felt Pads Protector 24 Pack", category: "Hardware & Home", price: 1.60, icon: "🪑", sub: "Anti-Scratch Chair Leg Pads" },
  { name: "Measuring Tape 3 Meters Dual Scale", category: "Hardware & Home", price: 1.49, icon: "📏", sub: "Retractable Steel Ruler Tape" },
  { name: "Brass Padlock 30mm with 3 Keys", category: "Hardware & Home", price: 2.99, icon: "🔒", sub: "Solid Brass Security Lock" },
  { name: "Super Glue Gel Fast Bonding 3g", category: "Hardware & Home", price: 0.50, icon: "🧪", sub: "Instant Metal Plastic Adhesive" },
  { name: "Electrical Insulation Tape Black 5 Roll Pack", category: "Hardware & Home", price: 1.20, icon: "🔌", sub: "Flame Retardant PVC Tape" },

  // Sports, Outdoor & Fitness
  { name: "Cosco Rubber Basketball Size 7", category: "Sports & Outdoor", price: 9.99, icon: "🏀", sub: "Official Match Grip Basketball" },
  { name: "Nivia Storm Football Size 5", category: "Sports & Outdoor", price: 8.49, icon: "⚽", sub: "All Weather Training Soccer Ball" },
  { name: "Yonex ZR 100 Light Badminton Racket", category: "Sports & Outdoor", price: 7.99, icon: "🏸", sub: "Aluminum Frame Shaft Racket" },
  { name: "Cosco Light Yellow Tennis Balls 3 Pack", category: "Sports & Outdoor", price: 2.49, icon: "🎾", sub: "High Bounce Felt Tennis Balls" },
  { name: "Boldfit Yoga Mat 6mm Anti Slip", category: "Sports & Outdoor", price: 8.99, icon: "🧘", sub: "TPE Cushioning Exercise Mat" },
  { name: "Resistance Loop Bands Set 3 Pack", category: "Sports & Outdoor", price: 4.49, icon: "🏋️", sub: "Elastic Workout Fitness Bands" },
  { name: "Cosco Adjustable Speed Jump Rope", category: "Sports & Outdoor", price: 2.10, icon: "🪢", sub: "Cardio Fitness Skipping Cord" },
  { name: "Hand Gripper Gym Exerciser 10-60kg", category: "Sports & Outdoor", price: 3.49, icon: "✊", sub: "Adjustable Forearm Resistance" },
  { name: "Stainless Steel Gym Shaker Bottle 750ml", category: "Sports & Outdoor", price: 5.99, icon: "🥤", sub: "Leak-Proof Protein Shaker" },
  { name: "Weightlifting Wrist Support Wraps Pair", category: "Sports & Outdoor", price: 2.99, icon: "🏋️", sub: "Heavy Duty Gym Wrist Straps" },
  { name: "Ankle Support Compression Sleeve", category: "Sports & Outdoor", price: 2.49, icon: "🦶", sub: "Elastic Sprain Protection Guard" },
  { name: "Knee Cap Support Brace Neoprene", category: "Sports & Outdoor", price: 3.99, icon: "🦵", sub: "Joint Pain Relief Knee Sleeve" },
  { name: "Quick Dry Microfiber Gym Sports Towel", category: "Sports & Outdoor", price: 2.99, icon: "🏃", sub: "Sweat Absorbent Workout Towel" },
  { name: "Running Waist Pack Belt Bag", category: "Sports & Outdoor", price: 3.99, icon: "🏃", sub: "Sweatproof Zipper Phone Belt" },
  { name: "Feather Badminton Shuttlecocks 6 Pack", category: "Sports & Outdoor", price: 4.20, icon: "🏸", sub: "Goose Feather Tournament Shuttles" },
  { name: "Table Tennis Balls White 6 Pack", category: "Sports & Outdoor", price: 1.80, icon: "🏓", sub: "3-Star Ping Pong Balls" },
  { name: "Anti-Fog UV Swimming Goggles", category: "Sports & Outdoor", price: 4.49, icon: "🤿", sub: "Silicone Leak-Free Eye Goggles" },
  { name: "Bicycle Combination Cable Lock", category: "Sports & Outdoor", price: 3.49, icon: "🚲", sub: "4-Digit Resettable Bike Wire" },
  { name: "Hydration Bladder Water Pouch 2L", category: "Sports & Outdoor", price: 6.99, icon: "🎒", sub: "Hiking Backpack Hydration Reservoir" },
  { name: "Fitness Resistance Bands Loop 5 Pack", category: "Sports & Outdoor", price: 5.20, icon: "🧘", sub: "Multi Resistance Exercise Bands" },

  // Party Accessories, Toys & Games
  { name: "Colorful Latex Party Balloons 50 Pack", category: "Toys & Party", price: 1.99, icon: "🎈", sub: "Multi Color Celebration Balloons" },
  { name: "Gold Birthday Sparkler Candles 10 Pack", category: "Toys & Party", price: 1.49, icon: "🕯️", sub: "Sparkling Cake Topper Candles" },
  { name: "Party Popper Celebration Confetti 30cm", category: "Toys & Party", price: 1.20, icon: "🎉", sub: "Air Compression Confetti Cannon" },
  { name: "UNO Classic Card Game", category: "Toys & Party", price: 2.99, icon: "🃏", sub: "Family Matching Card Game" },
  { name: "Monopoly Classic Board Game", category: "Toys & Party", price: 12.99, icon: "🎲", sub: "Real Estate Family Board Game" },
  { name: "Rubik's 3x3 Speed Cube", category: "Toys & Party", price: 3.49, icon: "🧩", sub: "Fast Smooth Rotating Puzzle" },
  { name: "Crayola Color Pencils 12 Pack", category: "Toys & Party", price: 2.20, icon: "✏️", sub: "Pre-Sharpened Art Drawing Pencils" },
  { name: "Play-Doh Classic Colors 4 Pack", category: "Toys & Party", price: 3.99, icon: "🎨", sub: "Non-Toxic Modeling Compound" },
  { name: "Wooden Jenga Tumbling Tower Game", category: "Toys & Party", price: 6.99, icon: "🧱", sub: "54 Block Wooden Stacking Game" },
  { name: "Waterproof Plastic Playing Cards 2 Decks", category: "Toys & Party", price: 2.80, icon: "🂡", sub: "Poker Playing Cards Pack" },
  { name: "Crepe Paper Party Streamers 4 Roll Pack", category: "Toys & Party", price: 1.10, icon: "🎀", sub: "Decor Crepe Paper Rolls" },
  { name: "Glow Sticks Party Pack 50 Pack", category: "Toys & Party", price: 3.99, icon: "🪄", sub: "Neon Light Up Bracelets" },
  { name: "Paper Plates 9-Inch Disposable 20 Pack", category: "Toys & Party", price: 1.49, icon: "🍽️", sub: "Biodegradable Party Plates" },
  { name: "Paper Cups 200ml Disposable 20 Pack", category: "Toys & Party", price: 1.20, icon: "🥤", sub: "Eco Party Drinking Cups" },
  { name: "Tissue Napkins Party Pack 100 Sheet", category: "Toys & Party", price: 1.25, icon: "🧻", sub: "Soft 2-Ply Party Tissues" },
  { name: "Party Noise Maker Horns 12 Pack", category: "Toys & Party", price: 1.60, icon: "🎺", sub: "Blowout Party Horns" },
  { name: "Foil Happy Birthday Banner Banner", category: "Toys & Party", price: 2.10, icon: "🚩", sub: "Golden Letter Wall Bunting" },
  { name: "Acrylic Happy Birthday Cake Topper", category: "Toys & Party", price: 1.49, icon: "🎂", sub: "Reusable Gold Mirror Cake Sign" },
  { name: "Paper Drinking Straws 50 Pack", category: "Toys & Party", price: 0.99, icon: "🥤", sub: "Striped Eco Friendly Straws" },
  { name: "Gift Wrapping Paper Sheets 5 Pack", category: "Toys & Party", price: 1.99, icon: "🎁", sub: "Assorted Glossy Present Wrap" },

  // Grooming Tools & Personal Beauty
  { name: "Gillette Guard Razor Cartridges 4 Pack", category: "Personal Care", price: 1.80, icon: "🪒", sub: "Single Blade Shaving Heads" },
  { name: "Nivea Men Deep Impact Shaving Gel 200ml", category: "Personal Care", price: 2.99, icon: "🧼", sub: "Black Carbon Cushioning Gel" },
  { name: "Old Spice Original Aftershave Splash 100ml", category: "Personal Care", price: 3.80, icon: "🧴", sub: "Classic Male Fragrance Splash" },
  { name: "Veet Hair Removal Cream Sensitive 100g", category: "Personal Care", price: 2.49, icon: "🧴", sub: "Aloe Vera Silk Smooth Cream" },
  { name: "Bombay Shaving Co. Charcoal Face Wash 100g", category: "Personal Care", price: 2.60, icon: "🧼", sub: "Deep Cleansing Pollution Control" },
  { name: "Vega 1000W Foldable Hair Dryer", category: "Personal Care", price: 9.99, icon: "💨", sub: "Dual Heat Speed Blow Dryer" },
  { name: "Philips Cordless Beard Trimmer BT1232", category: "Personal Care", price: 14.99, icon: "✂️", sub: "USB Charging Stainless Blade" },
  { name: "Vega Wooden Paddle Hair Brush", category: "Personal Care", price: 3.49, icon: "🪮", sub: "Anti-Static Cushion Pins" },
  { name: "Heavy Duty Stainless Nail Clipper", category: "Personal Care", price: 0.99, icon: "💅", sub: "Precision Fingernail Cutter" },
  { name: "Cotton Buds Swabs 200 Pack Jar", category: "Personal Care", price: 1.10, icon: "🧹", sub: "100% Pure Cotton Ear Buds" },
  { name: "Blackhead Remover Extractor Tool Kit 4pc", category: "Personal Care", price: 1.99, icon: "🔬", sub: "Stainless Comedone Needles" },
  { name: "Natural Pumice Stone Foot Scrubber", category: "Personal Care", price: 1.20, icon: "🪨", sub: "Exfoliating Pedicure Scrub" },
  { name: "Hyaluronic Acid Sheet Face Mask 2 Pack", category: "Personal Care", price: 2.49, icon: "🎭", sub: "Deep Moisture Facial Sheet" },
  { name: "Matte Pastel Hair Claw Clips 4 Pack", category: "Personal Care", price: 2.10, icon: "💇", sub: "Strong Hold Non-Slip Jaw Clips" },
  { name: "Biore Cleansing Makeup Remover Wipes 30ct", category: "Personal Care", price: 3.99, icon: "🧻", sub: "Waterproof Facial Tissues" }
];

// Generator for 3,000 Quick-Commerce & Retail Market Basket Association Rules
function generate3000Rules() {
  const seedPairs = [
    // Blinkit Quick-Commerce Core Bundles
    { ant: ["Amul Taaza Toned Milk 500ml", "English Oven Brown Bread"], con: "Amul Butter 100g", supp: 0.42, conf: 89, lift: 3.40 },
    { ant: ["Maggi 2-Minute Masala Noodles 4-Pack", "Amul Cheese Slices 200g"], con: "Coca-Cola Soft Drink 750ml", supp: 0.38, conf: 86, lift: 3.15 },
    { ant: ["Lay's India's Magic Masala Chips", "Thums Up Soft Drink 750ml"], con: "Kurkure Masala Munch", supp: 0.39, conf: 88, lift: 3.25 },
    { ant: ["Aashirvaad Shudh Chakki Atta 5kg", "Fortune Sunlite Sunflower Oil 1L"], con: "Tata Salt Vacuum Evaporated 1kg", supp: 0.37, conf: 84, lift: 2.95 },
    { ant: ["India Gate Basmati Rice Feast 1kg", "Tata Sampann Unpolished Toor Dal 1kg"], con: "Dhara Kachi Ghani Mustard Oil 1L", supp: 0.36, conf: 83, lift: 2.85 },
    { ant: ["Fresh Onion / Pyaz 1kg", "Potato / Aloo 1kg"], con: "Hybrid Tomato 1kg", supp: 0.45, conf: 92, lift: 3.65 },
    { ant: ["Fresh Coriander / Dhania 100g", "Green Chillies 100g"], con: "Ginger / Adrak 250g", supp: 0.34, conf: 81, lift: 2.75 },
    { ant: ["Paracetamol 650", "Vicks Vaporub 50g"], con: "ENO Fruit Salt Fast Relief", supp: 0.31, conf: 79, lift: 2.65 },
    { ant: ["Volini Pain Relief Spray 50g", "Moov Pain Relief Balm"], con: "Dettol Antiseptic Liquid 250ml", supp: 0.28, conf: 76, lift: 2.45 },
    { ant: ["Colgate MaxFresh Toothpaste 150g", "Oral-B UltraSoft Toothbrush"], con: "Dettol Antibacterial Liquid Handwash", supp: 0.35, conf: 82, lift: 2.90 },
    { ant: ["Head & Shoulders Anti-Dandruff Shampoo", "Pantene Silky Smooth Conditioner"], con: "Dove Cream Beauty Bar Soap", supp: 0.36, conf: 85, lift: 3.10 },
    { ant: ["Vim Liquid Gel Lemon 500ml", "Scotch-Brite Scrub Pad 3 Pack"], con: "Surf Excel Matic Liquid Detergent 1L", supp: 0.38, conf: 87, lift: 3.20 },
    { ant: ["Harpic Power Plus Toilet Cleaner 500ml", "Lizol Disinfectant Floor Cleaner 500ml"], con: "Colin Glass & Surface Cleaner Spray", supp: 0.33, conf: 80, lift: 2.70 },
    { ant: ["Cadbury Dairy Milk Silk Chocolate 150g", "Ferrero Rocher 16 Pieces"], con: "Haldiram's Gulab Jamun Tin 1kg", supp: 0.32, conf: 78, lift: 2.55 },
    { ant: ["Pampers All Round Protection Pants (M) 34ct", "Himalaya Gentle Baby Wipes 72ct"], con: "Johnson's Baby Lotion 200ml", supp: 0.37, conf: 86, lift: 3.15 },
    { ant: ["Pedigree Adult Chicken & Rice Dog Food 1.2kg", "Meat Up Chicken Biscuits Dog Treats"], con: "Drools Focus Adult Dog Food 1kg", supp: 0.33, conf: 81, lift: 2.75 },
    { ant: ["Classmate Pulse Notebook 140 Pages", "Pilot V7 Hi-Tecpoint Pen"], con: "Pastel Sticky Notes", supp: 0.30, conf: 77, lift: 2.40 },
    { ant: ["Kwality Wall's Vanilla Ice Cream 700ml", "Frozen Butter Waffles 6pk"], con: "Hershey's Chocolate Syrup 623g", supp: 0.41, conf: 88, lift: 3.35 },
    { ant: ["boAt BassHeads 100 Wired Earphones", "Portronics Type-C Fast Charging Cable 1.5m"], con: "Mi 10000mAh Power Bank 3i", supp: 0.36, conf: 85, lift: 3.10 },
    { ant: ["Milton Thermosteel Water Bottle 750ml", "Borosil Glass Storage Container 400ml"], con: "Stainless Steel Tiffin Box 3 Tier", supp: 0.34, conf: 82, lift: 2.90 },
    { ant: ["Nutrabay Pure Whey Protein Isolate 1kg", "Fast&Up Charge Vitamin C 20 Tablets"], con: "Stainless Steel Gym Shaker Bottle 750ml", supp: 0.39, conf: 87, lift: 3.20 },
    { ant: ["Nutella Hazelnut Cocoa Spread 350g", "Lotus Biscoff Caramelized Biscuits 250g"], con: "Davidoff Rich Aroma Instant Coffee 100g", supp: 0.37, conf: 86, lift: 3.15 },
    { ant: ["WD-40 Multi-Use Rust Spray 100ml", "Stanley Utility Snap-Off Cutter Knife"], con: "3M Scotch Double Sided Foam Tape", supp: 0.32, conf: 80, lift: 2.75 },
    { ant: ["Boldfit Yoga Mat 6mm Anti Slip", "Resistance Loop Bands Set 3 Pack"], con: "Stainless Steel Gym Shaker Bottle 750ml", supp: 0.35, conf: 83, lift: 2.95 },
    { ant: ["Colorful Latex Party Balloons 50 Pack", "Gold Birthday Sparkler Candles 10 Pack"], con: "Party Popper Celebration Confetti 30cm", supp: 0.43, conf: 91, lift: 3.50 }
  ];

  const ruleList = [];
  let idCounter = 1;

  // Add seed rules first
  seedPairs.forEach(s => {
    ruleList.push({
      id: idCounter++,
      antecedent: s.ant,
      consequent: s.con,
      support: s.supp,
      confidence: s.conf,
      lift: s.lift
    });
  });

  // Group CATALOG items by Category
  const catMap = {};
  CATALOG.forEach(p => {
    if (!catMap[p.category]) catMap[p.category] = [];
    catMap[p.category].push(p.name);
  });

  const categories = Object.keys(catMap);

  // Generate systematic intra-category and inter-category rules up to 3,000
  let loopIndex = 0;
  while (ruleList.length < 3000) {
    const catA = categories[loopIndex % categories.length];
    const catB = categories[(loopIndex + 1) % categories.length];
    loopIndex++;

    const itemsA = catMap[catA];
    const itemsB = catMap[catB];

    if (!itemsA || itemsA.length === 0) continue;

    for (let i = 0; i < itemsA.length && ruleList.length < 3000; i++) {
      for (let j = i + 1; j < itemsA.length && ruleList.length < 3000; j++) {
        const antecedent = [itemsA[i]];
        if ((i + j) % 3 === 0 && itemsA[j + 1]) {
          antecedent.push(itemsA[j]);
        }
        
        let consequent = itemsA[(j + 2) % itemsA.length];
        if (i % 2 === 1 && itemsB && itemsB.length > 0) {
          consequent = itemsB[(i + j) % itemsB.length];
        }

        if (antecedent.includes(consequent)) continue;

        const supp = parseFloat((0.08 + ((i * 13 + j * 7 + loopIndex * 3) % 32) * 0.01).toFixed(2));
        const conf = 55 + ((i * 17 + j * 11 + loopIndex * 5) % 38);
        const lift = parseFloat((1.35 + ((i * 19 + j * 13 + loopIndex * 7) % 24) * 0.1).toFixed(2));

        ruleList.push({
          id: idCounter++,
          antecedent,
          consequent,
          support: supp,
          confidence: conf,
          lift
        });
      }
    }
  }

  return ruleList.slice(0, 3000);
}

const DEFAULT_RULES = generate3000Rules();

const PRODUCT_MAP = {};
CATALOG.forEach(p => {
  PRODUCT_MAP[p.name] = p;
});

// Preset Sample Transactions Across Blinkit & Retail Categories
const SAMPLE_PRESETS = [
  { label: "⚡ Blinkit Quick Breakfast", text: "Bought Amul Taaza Toned Milk 500ml, English Oven Brown Bread, Amul Butter 100g and eggs" },
  { label: "🌶️ Indian Cooking Essentials", text: "Picked up Fresh Onion 1kg, Potato 1kg, Hybrid Tomato 1kg, Green Chillies and Dhania" },
  { label: "🍜 Midnight Snack Craving", text: "Got Maggi 2-Minute Masala Noodles, Amul Cheese Slices and Coca-Cola Soft Drink" },
  { label: "💊 Blinkit 10-Min Pharmacy", text: "Picked up Crocin Advance Paracetamol 650, Vicks Vaporub, ENO Fruit Salt and Dettol" },
  { label: "🧼 Grooming & Hygiene", text: "Need Dettol Liquid Handwash, Dove Soap, Colgate MaxFresh Toothpaste and Shampoo" },
  { label: "🧹 Home Cleaning Essentials", text: "Got Vim Liquid Gel Lemon, Scotch-Brite Scrub Pad, Surf Excel Matic and Lizol Floor Cleaner" },
  { label: "🍫 Chocolate & Sweet Tooth", text: "Picked up Cadbury Dairy Milk Silk, KitKat, Ferrero Rocher and Haldiram's Gulab Jamun" },
  { label: "🍼 Baby & Pet Essentials", text: "Bought Pampers Diaper Pants, Himalaya Baby Wipes, Pedigree Dog Food and Cat Treats" }
];

// Preset Shopping Carts
const CART_PRESETS = [
  { label: "⚡ Blinkit Morning Pantry", items: ["Amul Taaza Toned Milk 500ml", "English Oven Brown Bread", "Amul Butter 100g", "Farm Fresh Eggs 6 Pack"] },
  { label: "🌶️ Desi Kitchen Setup", items: ["Aashirvaad Shudh Chakki Atta 5kg", "Fortune Sunlite Sunflower Oil 1L", "Tata Salt Vacuum Evaporated 1kg", "Fresh Onion / Pyaz 1kg", "Potato / Aloo 1kg"] },
  { label: "🍕 Midnight Munchies", items: ["Lay's India's Magic Masala Chips", "Thums Up Soft Drink 750ml", "Kurkure Masala Munch", "Haldiram's Nagpur Bhujia Sev 200g"] },
  { label: "💊 Quick Health Kit", items: ["Crocin Advance Paracetamol 650mg", "Vicks Vaporub 50g", "ENO Fruit Salt Fast Relief", "Dettol Antiseptic Liquid 250ml"] },
  { label: "🧼 Daily Self-Care", items: ["Dettol Antibacterial Liquid Handwash", "Dove Cream Beauty Bar Soap", "Colgate MaxFresh Toothpaste 150g", "Sensodyne Rapid Relief Toothpaste"] },
  { label: "🍼 Baby & Toddler Care", items: ["Pampers All Round Protection Pants (M) 34ct", "Himalaya Gentle Baby Wipes 72ct", "Johnson's Baby Lotion 200ml"] },
  { label: "🐾 Blinkit Pet Care", items: ["Pedigree Adult Chicken & Rice Dog Food 1.2kg", "Meat Up Chicken Biscuits Dog Treats", "Whiskas Ocean Fish Wet Cat Food 85g"] }
];

// Global Multi-Currency Support Engine
const CURRENCIES = {
  USD: { code: "USD", symbol: "$", rate: 1.0, flag: "🇺🇸", name: "US Dollar" },
  EUR: { code: "EUR", symbol: "€", rate: 0.92, flag: "🇪🇺", name: "Euro" },
  GBP: { code: "GBP", symbol: "£", rate: 0.78, flag: "🇬🇧", name: "British Pound" },
  JPY: { code: "JPY", symbol: "¥", rate: 145.0, flag: "🇯🇵", name: "Japanese Yen" },
  INR: { code: "INR", symbol: "₹", rate: 83.5, flag: "🇮🇳", name: "Indian Rupee" },
  CAD: { code: "CAD", symbol: "CA$", rate: 1.35, flag: "🇨🇦", name: "Canadian Dollar" },
  AUD: { code: "AUD", symbol: "A$", rate: 1.50, flag: "🇦🇺", name: "Australian Dollar" },
};

// Store Branches grouped by Currency / Region
const STORE_BRANCHES = {
  USD: [
    "Main Retail Store #104 (Flagship - NYC)",
    "Downtown Supermarket #202 (LA)",
    "Express Grocery #501 (Chicago)",
    "Westside Outlet #308 (Miami)"
  ],
  EUR: [
    "Paris Flagship Store #104 (France)",
    "Berlin Central Supermarket #202 (Germany)",
    "Amsterdam Express #501 (Netherlands)",
    "Madrid Retail Outlet #308 (Spain)"
  ],
  GBP: [
    "London Oxford St #104 (Flagship - UK)",
    "Manchester Supermarket #202 (UK)",
    "Edinburgh Express #501 (Scotland)",
    "Birmingham Outlet #308 (UK)"
  ],
  JPY: [
    "Tokyo Ginza Store #104 (Flagship - Japan)",
    "Shibuya Supermarket #202 (Tokyo)",
    "Osaka Umeda Express #501 (Kansai)",
    "Kyoto Heritage Outlet #308 (Kansai)"
  ],
  INR: [
    "Mumbai Central Store #104 (Flagship - MH)",
    "Bengaluru Supermarket #202 (KA)",
    "Delhi NCR Express #501 (DL)",
    "Hyderabad Hitec Outlet #308 (TS)"
  ],
  CAD: [
    "Toronto Eaton Store #104 (Flagship - ON)",
    "Vancouver Supermarket #202 (BC)",
    "Montreal Express #501 (QC)",
    "Calgary West Outlet #308 (AB)"
  ],
  AUD: [
    "Sydney CBD Store #104 (Flagship - NSW)",
    "Melbourne Supermarket #202 (VIC)",
    "Brisbane Express #501 (QLD)",
    "Perth Coastal Outlet #308 (WA)"
  ]
};

export default function Home() {
  const router = useRouter();
  const [activeNav, setActiveNav] = useState("Overview");
  const [inputText, setInputText] = useState("Bought milk, bread, butter and eggs");
  
  // Multi-Currency State
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);

  function formatPrice(amountUSD) {
    const curr = CURRENCIES[selectedCurrency] || CURRENCIES.USD;
    const num = typeof amountUSD === "number" ? amountUSD : parseFloat(amountUSD || 0);
    const converted = num * curr.rate;
    if (selectedCurrency === "JPY") {
      return `${curr.symbol}${Math.round(converted).toLocaleString()}`;
    }
    return `${curr.symbol}${converted.toFixed(2)}`;
  }
  
  // Real-time NLP analyzed result state
  const [activeAnalysis, setActiveAnalysis] = useState({
    transaction: "Bought milk, bread, butter and eggs",
    products: ["Milk", "Bread", "Butter", "Eggs"],
    keywords: ["bought", "milk", "bread", "butter", "eggs"],
    intent: "Breakfast Shopping",
    confidence: 94,
    recommendations: ["Jam", "Honey", "Cereal", "Yogurt", "Orange Juice"],
    breakdown: {
      score: 94,
      catalogMatchScore: 48,
      ruleDensityScore: 30,
      transformerScore: 24,
      ambiguityDeduction: 8,
      explanation: "94% score achieved via 4 exact catalog product matches (Milk, Bread, Butter, Eggs), 30% rule co-occurrence density, and high transformer vector alignment for Breakfast Shopping."
    }
  });

  // Header & Settings State
  const [selectedDateRange, setSelectedDateRange] = useState("May 17 – May 24, 2024");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showConfidenceModal, setShowConfidenceModal] = useState(false);
  const [storeName, setStoreName] = useState(STORE_BRANCHES.USD[0]);
  const [nlpSensitivity, setNlpSensitivity] = useState("High Precision (94%)");
  const [autoCrossSell, setAutoCrossSell] = useState(true);
  const [enableToasts, setEnableToasts] = useState(true);
  const [userSession, setUserSession] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("relio_user_session");
      if (saved) {
        setUserSession(JSON.parse(saved));
      }
    } catch (e) {}
  }, []);

  // Real-Time Notifications State
  const [notifications, setNotifications] = useState([
    {
      id: "init-1",
      icon: "📈",
      title: "New Lift Record",
      text: "Bread + Butter → Jam reached 2.45 lift score.",
      time: "2m ago",
      unread: true
    },
    {
      id: "init-2",
      icon: "🧠",
      title: "NLP Model Accuracy",
      text: "Transformer engine accuracy updated to 94.0%.",
      time: "8m ago",
      unread: true
    },
    {
      id: "init-3",
      icon: "🛒",
      title: "Affinity Surge Alert",
      text: "Breakfast items co-occurrence increased by 15%.",
      time: "15m ago",
      unread: true
    }
  ]);

  const unreadNotificationCount = useMemo(() => {
    return notifications.filter(n => n.unread).length;
  }, [notifications]);

  const addNotification = (title, text, icon = "🔔") => {
    const notif = {
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      icon,
      title,
      text,
      time: "Just now",
      unread: true
    };
    setNotifications(prev => [notif, ...prev].slice(0, 20));
  };

  useEffect(() => {
    const liveAlerts = [
      { icon: "⚡", title: "Live Cross-Sell Event", text: "Customer added Coffee → Creamer & Sugar suggested." },
      { icon: "📊", title: "Rule Confidence Boost", text: "Pasta + Tomato Sauce confidence surged to 81%." },
      { icon: "🏪", title: "Branch Inventory Notice", text: "High affinity item Milk moving fast at Flagship Store." },
      { icon: "🎯", title: "NLP Vector Match", text: "Basket 'Breakfast Shopping' matched 4 exact catalog items." },
      { icon: "💡", title: "Rule Recommendation", text: "New association detected: Pancake Mix → Maple Syrup." }
    ];
    let idx = 0;
    const interval = setInterval(() => {
      const alert = liveAlerts[idx % liveAlerts.length];
      idx++;
      addNotification(alert.title, alert.text, alert.icon);
    }, 18000);

    return () => clearInterval(interval);
  }, []);

  // Load saved currency and store branch from localStorage on mount
  useEffect(() => {
    try {
      const savedCurrency = localStorage.getItem("relio_selected_currency");
      const savedStore = localStorage.getItem("relio_store_name");
      if (savedCurrency && CURRENCIES[savedCurrency]) {
        setSelectedCurrency(savedCurrency);
      }
      if (savedStore) {
        setStoreName(savedStore);
      }
    } catch (e) {
      console.error("LocalStorage load error:", e);
    }
  }, []);

  const handleCurrencyChange = (newCurrencyCode) => {
    setSelectedCurrency(newCurrencyCode);
    try {
      localStorage.setItem("relio_selected_currency", newCurrencyCode);
    } catch (e) {}

    const availableBranches = STORE_BRANCHES[newCurrencyCode] || STORE_BRANCHES.USD;
    let nextStore = storeName;
    if (!availableBranches.includes(storeName)) {
      nextStore = availableBranches[0];
      setStoreName(nextStore);
      try {
        localStorage.setItem("relio_store_name", nextStore);
      } catch (e) {}
    }
    const curr = CURRENCIES[newCurrencyCode] || CURRENCIES.USD;
    triggerToast(`🌐 Currency changed to ${curr.name} (${curr.symbol})`);
  };

  const handleStoreChange = (newStoreBranch) => {
    setStoreName(newStoreBranch);
    try {
      localStorage.setItem("relio_store_name", newStoreBranch);
    } catch (e) {}
    triggerToast(`🏪 Store branch changed to ${newStoreBranch}`);
  };

  // Dynamic Rule Mining & Filtering State
  const [rules, setRules] = useState(DEFAULT_RULES);
  const [minSupport, setMinSupport] = useState(0.15);
  const [minConfidence, setMinConfidence] = useState(60);
  const [ruleSearchQuery, setRuleSearchQuery] = useState("");
  const [showAddRuleModal, setShowAddRuleModal] = useState(false);
  const [newAntecedents, setNewAntecedents] = useState("");
  const [newConsequent, setNewConsequent] = useState("");

  // Recommender & Cart State (List of objects { name, qty })
  const [cart, setCart] = useState([
    { name: "Milk", qty: 2 },
    { name: "Bread", qty: 2 },
    { name: "Butter", qty: 1 },
    { name: "Eggs", qty: 1 },
    { name: "Jam", qty: 1 },
    { name: "Coffee", qty: 1 },
    { name: "Sugar", qty: 1 },
    { name: "Orange Juice", qty: 1 },
    { name: "Pasta", qty: 2 },
    { name: "Cheese", qty: 1 },
  ]);

  // Toast & Checkout Modal State
  const [toastMessage, setToastMessage] = useState("");
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutData, setCheckoutData] = useState(null);

  function triggerToast(msg) {
    if (enableToasts) {
      setToastMessage(msg);
      setTimeout(() => setToastMessage(""), 2800);
    }
    const icon = msg.slice(0, 2).trim() || "🔔";
    addNotification("System Action", msg, icon.length <= 2 ? icon : "🔔");
  }

  // Catalog Category & Search Filter State in Recommendations Tab
  const [catalogCategory, setCatalogCategory] = useState("All");
  const [catalogSearch, setCatalogSearch] = useState("");
  const [showAllCatalogItems, setShowAllCatalogItems] = useState(false);
  const [selectedDropdownProduct, setSelectedDropdownProduct] = useState("");

  // Shopper Intent & Trending Products Dropdown Controls
  const [intentDropdownSelection, setIntentDropdownSelection] = useState("");
  const [showAllIntentsDropdown, setShowAllIntentsDropdown] = useState(false);
  const [trendingDropdownSelection, setTrendingDropdownSelection] = useState("");
  const [showAllTrendingDropdown, setShowAllTrendingDropdown] = useState(false);

  // --- Cart Helper Functions ---
  function addToCart(itemName) {
    setCart(prevCart => {
      const existing = prevCart.find(i => i.name === itemName);
      if (existing) {
        return prevCart.map(i => i.name === itemName ? { ...i, qty: i.qty + 1 } : i);
      } else {
        return [...prevCart, { name: itemName, qty: 1 }];
      }
    });
    triggerToast(`✓ Added ${itemName} to cart`);
  }

  function addAllToCart(itemNames) {
    if (!itemNames || itemNames.length === 0) return;
    setCart(prevCart => {
      let newCart = [...prevCart];
      itemNames.forEach(name => {
        const existingIndex = newCart.findIndex(i => i.name === name);
        if (existingIndex >= 0) {
          newCart[existingIndex] = { ...newCart[existingIndex], qty: newCart[existingIndex].qty + 1 };
        } else {
          newCart.push({ name, qty: 1 });
        }
      });
      return newCart;
    });
    triggerToast(`🛒 Added ${itemNames.length} recommended items to cart!`);
  }

  function updateQty(itemName, delta) {
    setCart(prevCart => {
      return prevCart
        .map(i => {
          if (i.name === itemName) {
            const newQty = i.qty + delta;
            return newQty > 0 ? { ...i, qty: newQty } : null;
          }
          return i;
        })
        .filter(Boolean);
    });
    if (delta > 0) triggerToast(`✓ Added another ${itemName}`);
  }

  function removeFromCart(itemName) {
    setCart(prevCart => prevCart.filter(i => i.name !== itemName));
    triggerToast(`Removed ${itemName} from cart`);
  }

  function clearCart() {
    setCart([]);
    triggerToast("🗑️ Cart cleared");
  }

  function loadCartPreset(itemsList, label) {
    setCart(itemsList.map(name => ({ name, qty: 1 })));
    triggerToast(`⚡ Loaded ${label || 'Preset Basket'}`);
  }

  function syncCartToNLP() {
    if (cart.length === 0) {
      triggerToast("Cart is empty! Add products first.");
      return;
    }
    const itemNames = cart.map(i => i.name.toLowerCase()).join(", ");
    const text = `Bought ${itemNames}`;
    setInputText(text);
    runNLP(text);
    setShowCartDrawer(false);
    setActiveNav("Overview");
    triggerToast("🧠 Synced & analyzed active cart in Relio NLP Engine!");
  }

  function handleCheckout() {
    if (cart.length === 0) {
      triggerToast("Cart is empty! Add products before checkout.");
      return;
    }
    const orderId = "RL-" + Math.floor(100000 + Math.random() * 900000);
    setCheckoutData({
      orderId,
      items: [...cart],
      totalPrice: cartStats.totalPrice,
      totalItems: cartStats.totalItems,
      lift: cartStats.projectedLift,
    });
    setShowCheckoutModal(true);
    setShowCartDrawer(false);
    setCart([]);
    triggerToast(`🎉 Order #${orderId} completed successfully!`);
  }

  // Calculate Cart Statistics
  const cartStats = useMemo(() => {
    let totalItems = 0;
    let totalPrice = 0;
    const itemNames = cart.map(c => c.name);

    cart.forEach(c => {
      const info = PRODUCT_MAP[c.name];
      const price = info ? info.price : 3.49;
      totalItems += c.qty;
      totalPrice += price * c.qty;
    });

    // Determine Dynamic Recommendations for Cart
    let recs = [];
    if (itemNames.includes("Milk") || itemNames.includes("Bread")) {
      recs.push("Jam", "Honey", "Cereal", "Yogurt", "Orange Juice");
    }
    if (itemNames.includes("Chips") || itemNames.includes("Cola")) {
      recs.push("Peanuts", "Salsa", "Beer", "Guacamole");
    }
    if (itemNames.includes("Pasta") || itemNames.includes("Tomato Sauce")) {
      recs.push("Parmesan Cheese", "Garlic Bread", "Olive Oil", "Wine");
    }
    if (itemNames.includes("Coffee")) {
      recs.push("Sugar", "Creamer", "Donuts", "Croissant");
    }
    if (itemNames.includes("Pancakes") || itemNames.includes("Bacon")) {
      recs.push("Maple Syrup", "Orange Juice", "Eggs");
    }
    if (itemNames.includes("Shampoo")) {
      recs.push("Conditioner", "Soap", "Toothpaste");
    }

    // Deduplicate & filter out items already in cart
    const filteredRecs = Array.from(new Set(recs)).filter(name => !itemNames.includes(name)).slice(0, 5);

    const projectedLift = cart.length > 0 ? (cart.length * 7.5 + 12.4).toFixed(1) : 0;

    return {
      totalItems,
      totalPrice: totalPrice.toFixed(2),
      recommendations: filteredRecs.length > 0 ? filteredRecs : ["Jam", "Honey", "Cereal", "Yogurt", "Orange Juice"].filter(n => !itemNames.includes(n)).slice(0, 5),
      projectedLift
    };
  }, [cart]);

  // --- Real-time NLP Processing Engine ---
  function runNLP(text, showToast = false, openExplanation = false) {
    if (!text || text.trim() === "") {
      if (showToast) triggerToast("⚠️ Please enter a transaction text to analyze.");
      return;
    }
    const lower = text.toLowerCase();

    // 1. Tokenize & Clean Keywords
    const rawTokens = lower.replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(Boolean);
    const stopWords = new Set(["bought", "pick", "picked", "up", "get", "got", "need", "purchased", "and", "with", "for", "the", "a", "an", "some", "i", "to", "buy", "want", "please", "also"]);
    const keywords = rawTokens.filter(t => t.length > 1 && !stopWords.has(t));

    // 2. Extract Products from full CATALOG
    const extractedProducts = [];
    CATALOG.forEach(item => {
      if (lower.includes(item.name.toLowerCase())) {
        extractedProducts.push(item.name);
      }
    });

    if (extractedProducts.length === 0 && keywords.length > 0) {
      keywords.slice(0, 5).forEach(k => {
        extractedProducts.push(k.charAt(0).toUpperCase() + k.slice(1));
      });
    }

    // 3. Classify Intent
    let intent = "General Grocery Shopping";

    if (lower.includes("paracetamol") || lower.includes("aspirin") || lower.includes("cough") || lower.includes("vitamin") || lower.includes("bandage") || lower.includes("medical") || lower.includes("pharmacy") || lower.includes("fever") || lower.includes("sanitizer") || lower.includes("aid")) {
      intent = "Pharmacy & Medical Essentials";
    } else if (lower.includes("dish soap") || lower.includes("laundry") || lower.includes("paper towel") || lower.includes("detergent") || lower.includes("cleaner") || lower.includes("trash bag") || lower.includes("sponge") || lower.includes("battery")) {
      intent = "Household & Cleaning Essentials";
    } else if (lower.includes("shampoo") || lower.includes("soap") || lower.includes("toothpaste") || lower.includes("wash") || lower.includes("conditioner") || lower.includes("hygiene") || lower.includes("moisturizer") || lower.includes("sunscreen")) {
      intent = "Personal Care & Hygiene";
    } else if (lower.includes("breakfast") || lower.includes("milk") || lower.includes("bread") || lower.includes("egg") || lower.includes("butter") || lower.includes("pancake") || lower.includes("cereal") || lower.includes("jam")) {
      intent = "Breakfast Shopping";
    } else if (lower.includes("party") || lower.includes("chips") || lower.includes("cola") || lower.includes("beer") || lower.includes("snack") || lower.includes("peanuts") || lower.includes("salsa") || lower.includes("popcorn")) {
      intent = "Party & Social Snacks";
    } else if (lower.includes("pasta") || lower.includes("sauce") || lower.includes("garlic") || lower.includes("dinner") || lower.includes("cheese") || lower.includes("wine") || lower.includes("rice") || lower.includes("oil")) {
      intent = "Kitchen & Pantry Prep";
    } else if (lower.includes("coffee") || lower.includes("creamer") || lower.includes("sugar") || lower.includes("donut") || lower.includes("tea") || lower.includes("croissant")) {
      intent = "Morning Coffee Break";
    } else if (extractedProducts.length > 0) {
      intent = `${extractedProducts[0]} Purchase Intent`;
    }

    // 4. Determine Dynamic Recommendations
    let recommendedNames = [];
    if (intent === "Pharmacy & Medical Essentials") {
      recommendedNames = ["Vitamin C", "First Aid Kit", "Bandages", "Multivitamins", "Hand Sanitizer"];
    } else if (intent === "Household & Cleaning Essentials") {
      recommendedNames = ["Paper Towels", "Fabric Softener", "Trash Bags", "Sponge", "Disinfectant Wipes"];
    } else if (intent === "Personal Care & Hygiene") {
      recommendedNames = ["Conditioner", "Body Wash", "Toothbrush", "Mouthwash", "Face Wash"];
    } else if (intent === "Breakfast Shopping") {
      recommendedNames = ["Jam", "Honey", "Cereal", "Yogurt", "Orange Juice"];
    } else if (intent === "Party & Social Snacks") {
      recommendedNames = ["Peanuts", "Salsa", "Beer", "Popcorn", "Energy Drink"];
    } else if (intent === "Kitchen & Pantry Prep") {
      recommendedNames = ["Parmesan Cheese", "Garlic Bread", "Olive Oil", "Salt", "Tomato Sauce"];
    } else if (intent === "Morning Coffee Break") {
      recommendedNames = ["Sugar", "Creamer", "Donuts", "Croissant", "Green Tea"];
    } else {
      recommendedNames = ["Jam", "Honey", "Paracetamol", "Shampoo", "Paper Towels"];
    }

    // Filter out extracted items from recommendations
    recommendedNames = recommendedNames.filter(n => !extractedProducts.includes(n)).slice(0, 5);
    if (recommendedNames.length === 0) {
      recommendedNames = ["Jam", "Honey", "Cereal", "Yogurt", "Orange Juice"].filter(n => !extractedProducts.includes(n)).slice(0, 5);
    }

    // 5. Find matching association rules based on extracted products
    const matchedRules = rules.filter(r => 
      r.antecedent.some(item => extractedProducts.includes(item)) ||
      extractedProducts.includes(r.consequent)
    );

    // 6. Dynamic Real-Time Confidence & Breakdown Calculation
    const numProducts = extractedProducts.length;
    const catalogMatchScore = Math.min(50, Math.max(18, Math.round((numProducts || 1) * 12)));
    const densityRatio = matchedRules.length > 0 ? Math.min(1.0, matchedRules.length / 5) : 0.4;
    const ruleDensityScore = Math.min(32, Math.max(10, Math.round((numProducts || 1) * 6 + densityRatio * 6)));
    const transformerScore = Math.min(28, Math.max(15, Math.round(18 + Math.min(6, (keywords.length || 1) * 1.5))));
    const noiseTokens = rawTokens.filter(t => stopWords.has(t));
    const ambiguityDeduction = Math.min(16, Math.max(2, Math.round((noiseTokens.length || 1) * 4)));

    const computedScore = catalogMatchScore + ruleDensityScore + transformerScore - ambiguityDeduction;
    const confidence = Math.min(99, Math.max(45, Math.round(computedScore)));

    const explanation = `${confidence}% score achieved via ${numProducts} extracted item${numProducts === 1 ? '' : 's'} (+${catalogMatchScore}%), active Apriori association rule density (+${ruleDensityScore}%), and Transformer vector intent classification (+${transformerScore}%), minus language noise (-${ambiguityDeduction}%).`;

    setActiveAnalysis({
      transaction: text,
      products: extractedProducts.length > 0 ? extractedProducts : ["Custom Item"],
      keywords: keywords.length > 0 ? keywords : ["transaction"],
      intent,
      confidence,
      recommendations: recommendedNames,
      matchedRules: matchedRules.length > 0 ? matchedRules : rules.slice(0, 3),
      breakdown: {
        score: confidence,
        catalogMatchScore,
        ruleDensityScore,
        transformerScore,
        ambiguityDeduction,
        explanation
      }
    });

    if (showToast) {
      triggerToast(`✨ Analyzed: ${intent} (${confidence}% confidence)`);
    }

    if (openExplanation) {
      setShowConfidenceModal(true);
    }
  }

  // Filtered Rules for Associations Tab
  const filteredRules = useMemo(() => {
    return rules.filter(r => {
      const matchSupport = r.support >= minSupport;
      const matchConfidence = r.confidence >= minConfidence;
      const ruleText = [...r.antecedent, r.consequent].join(" ").toLowerCase();
      const matchSearch = ruleText.includes(ruleSearchQuery.toLowerCase());
      return matchSupport && matchConfidence && matchSearch;
    });
  }, [rules, minSupport, minConfidence, ruleSearchQuery]);

  // Filtered Rules Pagination
  const [rulesPage, setRulesPage] = useState(1);
  const RULES_PER_PAGE = 50;

  useEffect(() => {
    setRulesPage(1);
  }, [minSupport, minConfidence, ruleSearchQuery]);

  const totalRulesPages = useMemo(() => {
    return Math.ceil(filteredRules.length / RULES_PER_PAGE) || 1;
  }, [filteredRules]);

  const pagedRules = useMemo(() => {
    const start = (rulesPage - 1) * RULES_PER_PAGE;
    return filteredRules.slice(start, start + RULES_PER_PAGE);
  }, [filteredRules, rulesPage]);

  // Filtered Catalog for Recommendations Tab
  const filteredCatalog = useMemo(() => {
    return CATALOG.filter(item => {
      const matchCat = catalogCategory === "All" || item.category.toLowerCase().includes(catalogCategory.toLowerCase());
      const matchSearch = item.name.toLowerCase().includes(catalogSearch.toLowerCase()) || item.category.toLowerCase().includes(catalogSearch.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [catalogCategory, catalogSearch]);

  // Add Custom Rule Handler
  function handleAddRule(e) {
    e.preventDefault();
    if (!newAntecedents || !newConsequent) return;
    const anteList = newAntecedents.split(",").map(s => s.trim()).filter(Boolean);
    const newRule = {
      id: Date.now(),
      antecedent: anteList,
      consequent: newConsequent.trim(),
      support: 0.20,
      confidence: 75,
      lift: 2.10
    };
    setRules([newRule, ...rules]);
    setNewAntecedents("");
    setNewConsequent("");
    setShowAddRuleModal(false);
  }

  // Metrics Data adjusted by selected date range
  const metricsData = useMemo(() => {
    if (selectedDateRange === "Last 30 Days") {
      return [
        { label: "Total Transactions", val: "54,820", trend: "+14.2% vs last period", icon: ShoppingBasket, color: "gold" },
        { label: "Catalog Products", val: `${CATALOG.length} Items`, trend: "+12 categories active", icon: Package, color: "sage" },
        { label: "Mined Associations", val: rules.length.toLocaleString(), trend: "+18.7% vs last period", icon: Network, color: "blue" },
        { label: "Latest Classification", val: "94.1%", trend: "+3.4% vs last period", icon: Target, color: "mauve" },
      ];
    }
    return [
      { label: "Total Transactions", val: "12,458", trend: "↑ 12.5% vs last 7 days", icon: ShoppingBasket, color: "gold" },
      { label: "Catalog Products", val: `${CATALOG.length} Items`, trend: "+12 categories active", icon: Package, color: "sage" },
      { label: "Mined Associations", val: rules.length.toLocaleString(), trend: "↑ 15.3% vs last 7 days", icon: Network, color: "blue" },
      { label: "Latest Classification", val: "92.7%", trend: "↑ 2.1% vs last 7 days", icon: Target, color: "mauve" },
    ];
  }, [selectedDateRange, rules]);

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">R</div>
          <div className="brand-text">
            <b>Relio</b>
            <span>Market Intelligence</span>
          </div>
        </div>

        <div className="nav-list">
          <button
            className={`nav-item ${activeNav === "Overview" ? "active" : ""}`}
            onClick={() => setActiveNav("Overview")}
          >
            <LayoutDashboard size={18} />
            <span>Overview</span>
          </button>
          <button
            className={`nav-item ${activeNav === "Basket Analysis" ? "active" : ""}`}
            onClick={() => setActiveNav("Basket Analysis")}
          >
            <ScanSearch size={18} />
            <span>Basket Analysis</span>
          </button>
          <button
            className={`nav-item ${activeNav === "Insights" ? "active" : ""}`}
            onClick={() => setActiveNav("Insights")}
          >
            <Brain size={18} />
            <span>Insights</span>
          </button>
          <button
            className={`nav-item ${activeNav === "Associations" ? "active" : ""}`}
            onClick={() => setActiveNav("Associations")}
          >
            <GitBranch size={18} />
            <span>Associations</span>
          </button>
          <button
            className={`nav-item ${activeNav === "Recommendations" ? "active" : ""}`}
            onClick={() => setActiveNav("Recommendations")}
          >
            <Sparkles size={18} />
            <span>Recommendations</span>
          </button>
          <button
            className={`nav-item ${activeNav === "Settings" ? "active" : ""}`}
            onClick={() => {
              setActiveNav("Settings");
              setShowSettingsModal(true);
            }}
          >
            <Sliders size={18} />
            <span>Settings</span>
          </button>
        </div>

        <div className="sidebar-footer">
          <div className="ai-badge-card">
            <div className="ai-badge-header">
              <Sparkles size={15} />
              <span>Relio AI</span>
            </div>
            <p>Understanding baskets. Unlocking opportunities.</p>
          </div>
        </div>
      </aside>

      {/* Main Content View */}
      <main className="main-content">
        {/* Top Navigation Bar */}
        <header className="topbar">
          <div>
            <div className="greeting-eyebrow">MARKET BASKET INTELLIGENCE</div>
            <h1>{activeNav === "Overview" ? "Welcome back!" : activeNav}</h1>
            <p className="subtitle">
              {activeNav === "Overview"
                ? "Here's what's happening with your data today."
                : `Discover purchasing patterns and NLP intelligence in ${activeNav.toLowerCase()}.`}
            </p>
          </div>

          <div className="topbar-actions">
            {/* Shopping Cart Button */}
            <button
              className="date-picker-btn"
              style={{
                background: cart.length > 0 ? "var(--gold-bg)" : "var(--surface)",
                borderColor: cart.length > 0 ? "var(--gold-border)" : "var(--border)",
                color: cart.length > 0 ? "var(--gold-text)" : "var(--ink)",
                fontWeight: 600
              }}
              onClick={() => {
                setShowCartDrawer(true);
                setShowDatePicker(false);
                setShowCurrencyPicker(false);
                setShowNotifications(false);
                setShowProfileMenu(false);
              }}
            >
              <ShoppingBag size={16} />
              <span>Cart ({cartStats.totalItems})</span>
              <span style={{ fontSize: 11, opacity: 0.8 }}>{formatPrice(cartStats.totalPrice)}</span>
            </button>



            {/* Notification Bell */}
            <button
              className="icon-button"
              style={{ position: "relative" }}
              title="Real-Time Notifications"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowDatePicker(false);
                setShowCurrencyPicker(false);
                setShowProfileMenu(false);
                setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
              }}
            >
              <Bell size={18} />
              {unreadNotificationCount > 0 && (
                <span className="notification-dot" style={{ display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: "#fff" }}>
                  {unreadNotificationCount > 9 ? "9+" : unreadNotificationCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="dropdown-panel" style={{ width: 340, right: 0, padding: 0, overflow: "hidden" }}>
                <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--surface-2)" }}>
                  <div style={{ fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                    <Bell size={14} /> Market Alerts & Real-Time Insights
                  </div>
                  {notifications.length > 0 && (
                    <button
                      onClick={() => setNotifications([])}
                      style={{ background: "none", border: "none", color: "var(--muted)", fontSize: 11, cursor: "pointer", fontWeight: 500 }}
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div style={{ maxHeight: 340, overflowY: "auto" }}>
                  {notifications.length === 0 ? (
                    <div style={{ padding: "24px 16px", textAlign: "center", color: "var(--muted)", fontSize: 13 }}>
                      <CheckCircle2 size={24} style={{ marginBottom: 6, opacity: 0.5 }} />
                      <p style={{ margin: 0 }}>No active notifications</p>
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div
                        key={notif.id}
                        className="dropdown-item"
                        style={{
                          display: "flex",
                          gap: 10,
                          padding: "10px 14px",
                          borderBottom: "1px solid var(--border)",
                          background: notif.unread ? "var(--gold-bg)" : "transparent"
                        }}
                      >
                        <span style={{ fontSize: 18, flexShrink: 0, marginTop: 2 }}>{notif.icon}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                            <b style={{ fontSize: 12, color: "var(--ink)" }}>{notif.title}</b>
                            <span style={{ fontSize: 10, color: "var(--muted)" }}>{notif.time}</span>
                          </div>
                          <small style={{ color: "var(--muted)", fontSize: 11, lineHeight: 1.3, display: "block" }}>
                            {notif.text}
                          </small>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Settings Button */}
            <button
              className="icon-button"
              title="Store Settings"
              onClick={() => {
                setShowSettingsModal(true);
                setShowDatePicker(false);
                setShowCurrencyPicker(false);
                setShowNotifications(false);
                setShowProfileMenu(false);
              }}
            >
              <Sliders size={18} />
            </button>

            {/* Profile Avatar */}
            <button
              className="user-avatar"
              style={{
                background: userSession?.provider === "Google" ? "linear-gradient(135deg, #4285F4 0%, #34A853 100%)" : "var(--plum)",
                color: "#ffffff",
                fontWeight: 700
              }}
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowDatePicker(false);
                setShowCurrencyPicker(false);
                setShowNotifications(false);
              }}
            >
              {userSession ? (userSession.name ? userSession.name.charAt(0).toUpperCase() : "G") : "R"}
            </button>

            {showProfileMenu && (
              <div className="dropdown-panel" style={{ width: 230, right: 0 }}>
                {userSession ? (
                  <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border)", background: "var(--surface-2)" }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: "var(--ink)" }}>{userSession.name}</div>
                    <div style={{ fontSize: 11, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis" }}>{userSession.email}</div>
                    {userSession.provider === "Google" && (
                      <div style={{ display: "inline-flex", alignItems: "center", gap: 4, marginTop: 4, padding: "2px 6px", background: "#E8F0FE", borderRadius: 4, color: "#1A73E8", fontSize: 10, fontWeight: 700 }}>
                        <svg width="10" height="10" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                        </svg>
                        Google Connected
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border)", background: "var(--surface-2)" }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: "var(--ink)" }}>Guest Merchant</div>
                    <div style={{ fontSize: 11, color: "var(--muted)" }}>Click below to Log In / Sign Up</div>
                  </div>
                )}
                <div
                  className="dropdown-item"
                  onClick={() => {
                    setShowSettingsModal(true);
                    setShowProfileMenu(false);
                  }}
                >
                  <Sliders size={14} /> <b>Store Settings</b>
                </div>
                <div
                  className="dropdown-item"
                  onClick={() => {
                    setShowProfileMenu(false);
                    triggerToast("📥 Exported rules & dataset to CSV successfully!");
                  }}
                >
                  <Download size={14} /> Export Dataset
                </div>
                <div
                  className="dropdown-item"
                  style={{ borderTop: "1px solid var(--border)", color: "#B36881", fontWeight: 700 }}
                  onClick={() => {
                    setShowProfileMenu(false);
                    localStorage.removeItem("relio_user_session");
                    setUserSession(null);
                    triggerToast("Logged out successfully");
                    router.push("/login");
                  }}
                >
                  <User size={14} /> <b>{userSession ? "Sign Out / Switch Account" : "Login / Sign Up Screen"}</b>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* --- VIEW 1: OVERVIEW --- */}
        {activeNav === "Overview" && (
          <div className="view-container">
            {/* Stat Cards Row */}
            <section className="metrics-grid">
              {metricsData.map((m, idx) => {
                const IconComponent = m.icon;
                return (
                  <div className="metric-card" key={idx}>
                    <div className={`metric-icon-box ${m.color}`}>
                      <IconComponent size={20} />
                    </div>
                    <div className="metric-details">
                      <span className="metric-label">{m.label}</span>
                      <span className="metric-value">{m.val}</span>
                      <span className="metric-trend">{m.trend}</span>
                    </div>
                  </div>
                );
              })}
            </section>

            {/* Middle Grid: Top Product Associations & Latest Insights */}
            <section className="middle-grid">
              <div className="dashboard-card">
                <div className="card-header">
                  <div className="card-title-group">
                    <h2>Top Product Associations</h2>
                    <p>Strongest relationships in your data</p>
                  </div>
                  <button className="view-all-btn" onClick={() => setActiveNav("Associations")}>
                    View all
                  </button>
                </div>

                <div className="rules-table-container">
                  <table className="rules-table">
                    <thead>
                      <tr>
                        <th>Rule</th>
                        <th>Support</th>
                        <th>Confidence</th>
                        <th>Lift</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rules.slice(0, 5).map(rule => (
                        <tr key={rule.id}>
                          <td>
                            <div className="rule-name">
                              <span className="rule-antecedent">{rule.antecedent.join(" + ")}</span>
                              <span className="rule-arrow">→</span>
                              <span className="rule-consequent">{rule.consequent}</span>
                            </div>
                          </td>
                          <td>{rule.support.toFixed(2)}</td>
                          <td>
                            <div className="confidence-bar-cell">
                              <span>{(rule.confidence / 100).toFixed(2)}</span>
                              <div className="mini-progress-track">
                                <div className="mini-progress-fill" style={{ width: `${rule.confidence}%` }} />
                              </div>
                            </div>
                          </td>
                          <td className="lift-tag">{rule.lift.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="dashboard-card">
                <div className="card-header">
                  <div className="card-title-group">
                    <h2>Latest Insights</h2>
                    <p>Most recent NLP classification</p>
                  </div>
                  <button className="view-all-btn" onClick={() => setActiveNav("Insights")}>
                    View all
                  </button>
                </div>

                <div className="insight-content">
                  <div>
                    <div className="insight-section-label">Transaction</div>
                    <div className="transaction-box">{activeAnalysis.transaction}</div>
                  </div>

                  <div>
                    <div className="insight-section-label">Products</div>
                    <div className="chips-wrapper">
                      {activeAnalysis.products.map((p, i) => (
                        <span key={i} className="chip sage">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="insight-section-label">Keywords</div>
                    <div className="chips-wrapper">
                      {activeAnalysis.keywords.map((k, i) => (
                        <span key={i} className="chip blue">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="intent-row">
                    <div>
                      <span className="intent-label">Intent</span>
                      <span className="chip mauve" style={{ fontSize: 12.5, fontWeight: 600, padding: "6px 12px" }}>
                        {activeAnalysis.intent}
                      </span>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ display: "flex", alignItems: "center", justifySelf: "flex-end", gap: 6 }}>
                        <span className="intent-label">Confidence</span>
                        <button
                          className="why-confidence-btn"
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            color: "var(--plum)",
                            background: "var(--gold-bg)",
                            border: "1px solid var(--gold-border)",
                            borderRadius: 6,
                            padding: "2px 7px",
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 3
                          }}
                          onClick={() => setShowConfidenceModal(true)}
                          title="Click to view full NLP Confidence Breakdown"
                        >
                          <HelpCircle size={12} />
                          <span>Why {activeAnalysis.confidence}%?</span>
                        </button>
                      </div>
                      <span className="confidence-score">{activeAnalysis.confidence}%</span>
                    </div>
                  </div>

                  <div className="confidence-progress-bar">
                    <div className="confidence-progress-fill" style={{ width: `${activeAnalysis.confidence}%` }} />
                  </div>
                </div>
              </div>
            </section>

            {/* Bottom Grid: Analyze a Basket & Top Recommendations */}
            <section className="bottom-grid">
              <div className="dashboard-card">
                <div className="card-header">
                  <div className="card-title-group">
                    <h2>Analyze a Basket</h2>
                    <p>Enter a transaction to analyze using NLP</p>
                  </div>
                </div>

                <form
                  className="analyzer-form"
                  onSubmit={e => {
                    e.preventDefault();
                    runNLP(inputText, true, true);
                  }}
                >
                  <div className="analyzer-input-wrap">
                    <Search size={18} />
                    <input
                      type="text"
                      className="analyzer-input"
                      value={inputText}
                      onChange={e => {
                        setInputText(e.target.value);
                        runNLP(e.target.value, false, false);
                      }}
                      onKeyDown={e => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          runNLP(inputText, true, true);
                        }
                      }}
                      placeholder="E.g., Bought milk, bread, butter and eggs"
                    />
                  </div>

                  <button type="submit" className="btn-primary-plum">
                    <Sparkles size={16} />
                    <span>Analyze Basket</span>
                  </button>
                </form>

                <div className="preset-chips">
                  <span>Try examples:</span>
                  {SAMPLE_PRESETS.map((preset, idx) => (
                    <button
                      key={idx}
                      className={`preset-chip-btn ${inputText.trim() === preset.text.trim() ? "active" : ""}`}
                      onClick={() => {
                        setInputText(preset.text);
                        runNLP(preset.text, true, true);
                      }}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="dashboard-card">
                <div className="card-header">
                  <div className="card-title-group">
                    <h2>Top Recommendations</h2>
                    <p>Recommended for the current basket</p>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <button
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        padding: "5px 10px",
                        borderRadius: 8,
                        background: "var(--plum)",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer"
                      }}
                      onClick={() => addAllToCart(activeAnalysis.recommendations)}
                    >
                      + Add All
                    </button>
                    <button className="view-all-btn" onClick={() => setActiveNav("Recommendations")}>
                      View all
                    </button>
                  </div>
                </div>

                <div className="recommendations-grid">
                  {activeAnalysis.recommendations.map(recKey => {
                    const item = PRODUCT_MAP[recKey] || { name: recKey, category: "Affinity Item", icon: "✨", sub: "Recommended" };
                    return (
                      <div className="rec-item-card" key={recKey}>
                        <div className="rec-icon-wrapper">{item.icon}</div>
                        <span className="rec-item-name">{item.name}</span>
                        <button
                          style={{
                            fontSize: 10,
                            padding: "3px 8px",
                            borderRadius: 6,
                            background: "var(--gold-bg)",
                            color: "var(--gold-text)",
                            fontWeight: 600,
                            marginTop: 2
                          }}
                          onClick={() => addToCart(item.name)}
                        >
                          + Add
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* --- VIEW 2: BASKET ANALYSIS --- */}
        {activeNav === "Basket Analysis" && (
          <div className="view-container">
            <div className="dashboard-card" style={{ marginBottom: 20 }}>
              <div className="card-header">
                <div className="card-title-group">
                  <h2>Interactive NLP Basket Playground</h2>
                  <p>Execute entity recognition, keyword lemmatization, and sentiment/intent classification</p>
                </div>
              </div>

              {/* Input Form */}
              <form
                className="analyzer-form"
                style={{ marginBottom: 14 }}
                onSubmit={e => {
                  e.preventDefault();
                  runNLP(inputText, true);
                }}
              >
                <div className="analyzer-input-wrap">
                  <Search size={18} />
                  <input
                    type="text"
                    className="analyzer-input"
                    value={inputText}
                    onChange={e => {
                      setInputText(e.target.value);
                      runNLP(e.target.value, false);
                    }}
                    onKeyDown={e => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        runNLP(inputText, true);
                      }
                    }}
                    placeholder="Enter transaction text (e.g. Bought milk, bread, butter and eggs)..."
                  />
                </div>
                <button type="submit" className="btn-primary-plum">
                  <RefreshCw size={16} /> Re-Run Analysis
                </button>
              </form>

              {/* Quick Sample Presets */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)" }}>Quick Presets:</span>
                {SAMPLE_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="preset-chip"
                    onClick={() => {
                      setInputText(preset.text);
                      runNLP(preset.text, true);
                    }}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Overview Metric Cards */}
              <div className="metrics-grid" style={{ marginBottom: 24 }}>
                <div className="metric-card">
                  <div className="metric-icon-box gold"><FileText size={20} /></div>
                  <div className="metric-details">
                    <span className="metric-label">Extracted Items</span>
                    <span className="metric-value">{activeAnalysis.products.length} Products</span>
                  </div>
                </div>
                <div className="metric-card">
                  <div className="metric-icon-box blue"><Brain size={20} /></div>
                  <div className="metric-details">
                    <span className="metric-label">Detected Intent</span>
                    <span className="metric-value" style={{ fontSize: 17 }}>{activeAnalysis.intent}</span>
                  </div>
                </div>
                <div className="metric-card">
                  <div className="metric-icon-box mauve"><Target size={20} /></div>
                  <div className="metric-details">
                    <span className="metric-label">NLP Model Confidence</span>
                    <span className="metric-value">{activeAnalysis.confidence}%</span>
                  </div>
                </div>
              </div>

              {/* --- ANALYSIS DETAILS SECTION (VISUAL NLP FLOW) --- */}
              <div style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: 24,
                marginBottom: 20
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                      <span>⚡</span> Analysis Details & NLP Pipeline Flow
                    </h3>
                    <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--muted)" }}>
                      Live step-by-step processing: Transaction → Products Detected → Intent → Related Products
                    </p>
                  </div>
                  <span className="pill-badge" style={{ background: "var(--gold-bg)", color: "var(--gold-text)", borderColor: "var(--gold-border)" }}>
                    <Sparkles size={12} /> Transformer v2.4 Active
                  </span>
                </div>

                {/* NLP Step-by-Step Sequence Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 14 }}>
                  
                  {/* Step 1: Transaction Input */}
                  <div style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 14,
                    padding: 16,
                    display: "flex",
                    flexDirection: "column"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--blue-text)", background: "var(--blue-bg)", padding: "4px 8px", borderRadius: 6 }}>
                        1. Transaction
                      </span>
                      <FileText size={16} style={{ color: "var(--blue-text)" }} />
                    </div>
                    <div style={{
                      background: "var(--surface-2)",
                      border: "1px dashed var(--border)",
                      borderRadius: 10,
                      padding: "10px 12px",
                      fontSize: 13,
                      fontStyle: "italic",
                      color: "var(--ink)",
                      marginBottom: 12,
                      flex: 1
                    }}>
                      "{activeAnalysis.transaction}"
                    </div>
                    <div style={{ fontSize: 11, color: "var(--muted)", display: "flex", alignItems: "center", gap: 4 }}>
                      <CheckCircle2 size={12} style={{ color: "var(--sage-text)" }} />
                      <span>{activeAnalysis.keywords.length} keywords tokenized</span>
                    </div>
                  </div>

                  {/* Step 2: Products Detected */}
                  <div style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 14,
                    padding: 16,
                    display: "flex",
                    flexDirection: "column"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--gold-text)", background: "var(--gold-bg)", padding: "4px 8px", borderRadius: 6 }}>
                        2. Products Detected
                      </span>
                      <Package size={16} style={{ color: "var(--gold-text)" }} />
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12, flex: 1 }}>
                      {activeAnalysis.products.map((p, i) => {
                        const catItem = PRODUCT_MAP[p];
                        const icon = catItem ? catItem.icon : "📦";
                        return (
                          <span key={i} className="item-tag" style={{ background: "var(--surface-2)", fontSize: 12, padding: "4px 8px" }}>
                            <span>{icon}</span> {p}
                          </span>
                        );
                      })}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--muted)", display: "flex", alignItems: "center", gap: 4 }}>
                      <CheckCircle2 size={12} style={{ color: "var(--sage-text)" }} />
                      <span>{activeAnalysis.products.length} catalog entity matches</span>
                    </div>
                  </div>

                  {/* Step 3: Intent Classification */}
                  <div style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 14,
                    padding: 16,
                    display: "flex",
                    flexDirection: "column"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--mauve-text)", background: "var(--mauve-bg)", padding: "4px 8px", borderRadius: 6 }}>
                        3. Intent Classifier
                      </span>
                      <Brain size={16} style={{ color: "var(--mauve-text)" }} />
                    </div>
                    <div style={{ marginBottom: 12, flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)", marginBottom: 6 }}>
                        {activeAnalysis.intent}
                      </div>
                      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--gold-text)", background: "var(--gold-bg)", padding: "3px 8px", borderRadius: 99, fontWeight: 600 }}>
                        <Target size={12} /> {activeAnalysis.confidence}% Confidence
                      </div>
                    </div>
                    <div style={{ fontSize: 11, color: "var(--muted)", display: "flex", alignItems: "center", gap: 4 }}>
                      <CheckCircle2 size={12} style={{ color: "var(--sage-text)" }} />
                      <span>Vector Sentiment Alignment</span>
                    </div>
                  </div>

                  {/* Step 4: Related Products */}
                  <div style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 14,
                    padding: 16,
                    display: "flex",
                    flexDirection: "column"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--sage-text)", background: "var(--sage-bg)", padding: "4px 8px", borderRadius: 6 }}>
                        4. Related Products
                      </span>
                      <Sparkles size={16} style={{ color: "var(--sage-text)" }} />
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12, flex: 1 }}>
                      {activeAnalysis.recommendations.map((rec, i) => {
                        const catItem = PRODUCT_MAP[rec];
                        const icon = catItem ? catItem.icon : "💡";
                        return (
                          <div key={i} style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 8, padding: "4px 8px", fontSize: 12 }}>
                            <span>{icon} {rec}</span>
                            <button
                              type="button"
                              onClick={() => addToCart(rec)}
                              title="Add to cart"
                              style={{ background: "none", border: "none", color: "var(--gold-text)", cursor: "pointer", display: "flex", alignItems: "center", padding: 2 }}
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--muted)", display: "flex", alignItems: "center", gap: 4 }}>
                      <CheckCircle2 size={12} style={{ color: "var(--sage-text)" }} />
                      <span>{activeAnalysis.recommendations.length} affinity recommendations</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* --- TRIGGERED ASSOCIATION RULES SECTION --- */}
              <div style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: 24,
                marginBottom: 20
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                      <GitBranch size={18} style={{ color: "var(--gold-text)" }} /> Active Market Association Rules
                    </h3>
                    <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--muted)" }}>
                      Apriori rules mined from transaction patterns matching items in this basket
                    </p>
                  </div>
                  <button
                    type="button"
                    className="preset-chip"
                    onClick={() => setShowAddRuleModal(true)}
                    style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}
                  >
                    <Plus size={14} /> Add Custom Rule
                  </button>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
                  {(activeAnalysis.matchedRules || rules.slice(0, 3)).map((rule, index) => (
                    <div
                      key={rule.id || index}
                      style={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        borderRadius: 14,
                        padding: 16,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between"
                      }}
                    >
                      <div style={{ marginBottom: 12 }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: "var(--gold-text)", background: "var(--gold-bg)", padding: "3px 8px", borderRadius: 6 }}>
                            Rule #{rule.id}
                          </span>
                          <span style={{ fontSize: 11, fontWeight: 600, color: "var(--sage-text)" }}>
                            Lift: {rule.lift}x
                          </span>
                        </div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                          <span>{rule.antecedent.join(" + ")}</span>
                          <ArrowRight size={14} style={{ color: "var(--muted)" }} />
                          <span style={{ color: "var(--gold-text)" }}>{rule.consequent}</span>
                        </div>
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-light, rgba(0,0,0,0.06))", paddingTop: 10, fontSize: 12 }}>
                        <span style={{ color: "var(--muted)" }}>Confidence: <b>{rule.confidence}%</b></span>
                        <span style={{ color: "var(--muted)" }}>Support: <b>{Math.round(rule.support * 100)}%</b></span>
                        <button
                          type="button"
                          onClick={() => addToCart(rule.consequent)}
                          style={{
                            background: "var(--gold-bg)",
                            border: "1px solid var(--gold-border)",
                            color: "var(--gold-text)",
                            borderRadius: 6,
                            padding: "4px 10px",
                            fontSize: 11,
                            fontWeight: 600,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 4
                          }}
                        >
                          <Plus size={12} /> Add {rule.consequent}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* --- DETECTED PRODUCTS CATALOG DETAILS --- */}
              <div style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: 24
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                      <Package size={18} style={{ color: "var(--blue-text)" }} /> Extracted Product Entities & Pricing
                    </h3>
                    <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--muted)" }}>
                      Live catalog items identified in transaction text with real-time price conversions ({selectedCurrency})
                    </p>
                  </div>
                  <span className="pill-badge">
                    {activeAnalysis.products.length} Products Found
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
                  {activeAnalysis.products.map((prodName, idx) => {
                    const productInfo = PRODUCT_MAP[prodName] || { name: prodName, category: "Extracted Entity", price: 2.99, icon: "📦", sub: "NLP Extracted" };
                    return (
                      <div
                        key={idx}
                        style={{
                          background: "var(--surface)",
                          border: "1px solid var(--border)",
                          borderRadius: 12,
                          padding: 14,
                          display: "flex",
                          alignItems: "center",
                          gap: 12
                        }}
                      >
                        <span style={{ fontSize: 24 }}>{productInfo.icon}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <b style={{ display: "block", fontSize: 13, color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {productInfo.name}
                          </b>
                          <small style={{ fontSize: 11, color: "var(--muted)" }}>{productInfo.category}</small>
                          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--gold-text)", marginTop: 2 }}>
                            {formatPrice(productInfo.price)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(productInfo.name)}
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            background: "var(--surface-2)",
                            border: "1px solid var(--border)",
                            color: "var(--ink)",
                            display: "flex",
                            alignItems: "center",
                            justify: "center",
                            cursor: "pointer",
                            flexShrink: 0
                          }}
                          title="Add to cart"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* --- VIEW 3: INSIGHTS --- */}
        {activeNav === "Insights" && (
          <div className="view-container">
            <div className="metrics-grid" style={{ marginBottom: 20 }}>
              <div className="metric-card">
                <div className="metric-icon-box gold"><TrendingUp size={20} /></div>
                <div className="metric-details">
                  <span className="metric-label">Top Co-occurring Pair</span>
                  <span className="metric-value" style={{ fontSize: 18 }}>Bread + Butter</span>
                  <span className="metric-trend">78% Confidence Score</span>
                </div>
              </div>
              <div className="metric-card">
                <div className="metric-icon-box sage"><ShoppingBasket size={20} /></div>
                <div className="metric-details">
                  <span className="metric-label">Avg Basket Size</span>
                  <span className="metric-value">4.2 Items</span>
                  <span className="metric-trend">+0.4 vs last month</span>
                </div>
              </div>
              <div className="metric-card">
                <div className="metric-icon-box blue"><Sparkles size={20} /></div>
                <div className="metric-details">
                  <span className="metric-label">Cross-sell Conversion</span>
                  <span className="metric-value">34.8%</span>
                  <span className="metric-trend">+5.2% lift performance</span>
                </div>
              </div>
              <div className="metric-card">
                <div className="metric-icon-box mauve"><Target size={20} /></div>
                <div className="metric-details">
                  <span className="metric-label">Most Frequent Category</span>
                  <span className="metric-value" style={{ fontSize: 18 }}>Breakfast & Bakery</span>
                  <span className="metric-trend">42% total volume</span>
                </div>
              </div>
            </div>

            <div className="middle-grid">
              <div className="dashboard-card">
                <div className="card-header" style={{ flexWrap: "wrap", gap: 12 }}>
                  <div className="card-title-group">
                    <h2>Shopper Intent Distribution</h2>
                    <p>Real-time transaction intent categorization (Top 5 + Dropdown Explorer)</p>
                  </div>
                  <span className="pill-badge mauve" style={{ fontWeight: 600, fontSize: 12 }}>
                    44,460 Analyzed Txns
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {(() => {
                    const allIntentItems = [
                      { label: "Blinkit Quick Breakfast & Dairy", pct: 28, items: "Amul Milk + Bread + Butter + Eggs + Dahi", icon: "🥛", color: "#C05621", bg: "#FEEBC8", category: "Dairy & Bakery", volume: "12.4k txns" },
                      { label: "Indian Kitchen & Pantry Cooking", pct: 18, items: "Chakki Atta + Sunflower Oil + Basmati Rice + Dal", icon: "🌾", color: "#9B2C2C", bg: "#FFF5F5", category: "Pantry Staples", volume: "8.3k txns" },
                      { label: "Party, Beverages & Snacks", pct: 14, items: "Lay's Chips + Thums Up + Kurkure + Namkeen", icon: "🍿", color: "#276749", bg: "#F0FFF4", category: "Snacks & Soda", volume: "6.2k txns" },
                      { label: "10-Min Pharmacy & Health Care", pct: 11, items: "Paracetamol 650 + Vicks + ENO + Volini + Dettol", icon: "💊", color: "#2B6CB0", bg: "#EBF8FF", category: "Pharmacy", volume: "4.8k txns" },
                      { label: "Personal Care & Daily Hygiene", pct: 9, items: "Dove Soap + Head & Shoulders + Colgate + Lotion", icon: "🧼", color: "#6B46C1", bg: "#FAF5FF", category: "Personal Care", volume: "3.9k txns" },
                      { label: "Household & Cleaning Essentials", pct: 7, items: "Vim Liquid Gel + Surf Excel + Lizol + Scrub Pad", icon: "🧹", color: "#2C7A7B", bg: "#E6FFFA", category: "Home Cleaning", volume: "3.1k txns" },
                      { label: "Baby Care & Infant Needs", pct: 5, items: "Pampers Diapers + Himalaya Wipes + Baby Lotion", icon: "🍼", color: "#D69E2E", bg: "#FEFCBF", category: "Baby Care", volume: "2.2k txns" },
                      { label: "Blinkit Pet Care & Food", pct: 4, items: "Pedigree Dog Food + Whiskas Cat Food + Treats", icon: "🐾", color: "#DD6B20", bg: "#FEEBC8", category: "Pet Supplies", volume: "1.7k txns" },
                      { label: "Sweets & Confectionery", pct: 2, items: "Cadbury Silk + Ferrero Rocher + Gulab Jamun", icon: "🍫", color: "#B83280", bg: "#FFF5F7", category: "Desserts", volume: "890 txns" },
                      { label: "Stationery & Utility", pct: 2, items: "Duracell Batteries + Notebook + Pilot Pen", icon: "🔋", color: "#4A5568", bg: "#EDF2F7", category: "Office & Utility", volume: "850 txns" },
                    ];

                    const top5Items = allIntentItems.slice(0, 5);
                    const remainingItems = allIntentItems.slice(5);

                    return (
                      <>
                        {/* Top 5 Primary Intent Segments */}
                        {top5Items.map((item, i) => (
                          <div key={i} style={{ padding: "10px 12px", borderRadius: 10, background: "var(--surface-2)", border: "1px solid var(--border-light)" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                                <span style={{ fontSize: 16 }}>{item.icon}</span>
                                <span style={{ fontWeight: 600, fontSize: 13, color: "var(--text-main)" }}>{item.label}</span>
                                <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 99, background: item.bg, color: item.color, fontWeight: 600 }}>
                                  {item.category}
                                </span>
                              </div>
                              <div style={{ textAlign: "right", minWidth: 80 }}>
                                <span style={{ fontWeight: 700, fontSize: 14, color: item.color }}>{item.pct}%</span>
                                <span style={{ fontSize: 11, color: "var(--text-light)", marginLeft: 4 }}>({item.volume})</span>
                              </div>
                            </div>

                            <div style={{ height: 8, background: "var(--border-light)", borderRadius: 99, overflow: "hidden", marginBottom: 6 }}>
                              <div style={{ width: `${item.pct}%`, height: "100%", background: item.color, borderRadius: 99, transition: "width 0.4s ease" }} />
                            </div>

                            <div style={{ fontSize: 11, color: "var(--text-muted)", display: "flex", justifyContent: "space-between" }}>
                              <span>Bundled Co-occurrences: <b>{item.items}</b></span>
                            </div>
                          </div>
                        ))}

                        {/* Interactive Dropdown Selector for Additional Segments */}
                        <div style={{ marginTop: 6, padding: "12px 14px", background: "var(--surface-2)", border: "1px dashed var(--border)", borderRadius: 12, display: "flex", flexDirection: "column", gap: 10 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6 }}>
                              <Sliders size={14} /> Explore 5 More Intent Segments:
                            </span>
                            <button
                              type="button"
                              onClick={() => setShowAllIntentsDropdown(!showAllIntentsDropdown)}
                              style={{ background: "none", border: "none", color: "var(--gold-text)", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}
                            >
                              {showAllIntentsDropdown ? "Collapse ▲" : "Show All Segments ▼"}
                            </button>
                          </div>

                          <select
                            value={intentDropdownSelection}
                            onChange={e => {
                              setIntentDropdownSelection(e.target.value);
                              if (e.target.value === "SHOW_ALL") setShowAllIntentsDropdown(true);
                            }}
                            className="analyzer-input"
                            style={{ width: "100%", padding: "8px 12px", fontSize: 12, borderRadius: 8, background: "var(--surface)", border: "1px solid var(--border)", cursor: "pointer" }}
                          >
                            <option value="">▼ Select additional intent segment from dropdown...</option>
                            {remainingItems.map((item, idx) => (
                              <option key={idx} value={item.label}>
                                {item.icon} {item.label} ({item.pct}% | {item.volume})
                              </option>
                            ))}
                            <option value="SHOW_ALL">✨ Expand All 10 Segments</option>
                          </select>
                        </div>

                        {/* Render Dropdown Selected Segment or All Remaining Segments */}
                        {remainingItems
                          .filter(item => showAllIntentsDropdown || intentDropdownSelection === "SHOW_ALL" || intentDropdownSelection === item.label)
                          .map((item, i) => (
                            <div key={`extra-${i}`} style={{ padding: "10px 12px", borderRadius: 10, background: "var(--surface-2)", border: "2px solid var(--gold-border, var(--border))" }}>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                                  <span style={{ fontSize: 16 }}>{item.icon}</span>
                                  <span style={{ fontWeight: 600, fontSize: 13, color: "var(--text-main)" }}>{item.label}</span>
                                  <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 99, background: item.bg, color: item.color, fontWeight: 600 }}>
                                    {item.category} (Dropdown Selected)
                                  </span>
                                </div>
                                <div style={{ textAlign: "right", minWidth: 80 }}>
                                  <span style={{ fontWeight: 700, fontSize: 14, color: item.color }}>{item.pct}%</span>
                                  <span style={{ fontSize: 11, color: "var(--text-light)", marginLeft: 4 }}>({item.volume})</span>
                                </div>
                              </div>

                              <div style={{ height: 8, background: "var(--border-light)", borderRadius: 99, overflow: "hidden", marginBottom: 6 }}>
                                <div style={{ width: `${item.pct}%`, height: "100%", background: item.color, borderRadius: 99, transition: "width 0.4s ease" }} />
                              </div>

                              <div style={{ fontSize: 11, color: "var(--text-muted)", display: "flex", justifyContent: "space-between" }}>
                                <span>Bundled Co-occurrences: <b>{item.items}</b></span>
                              </div>
                            </div>
                          ))}
                      </>
                    );
                  })()}
                </div>
              </div>

              <div className="dashboard-card">
                <div className="card-header">
                  <div className="card-title-group">
                    <h2>Trending Products</h2>
                    <p>Highest growth co-purchased items (Top 5 + Dropdown)</p>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {(() => {
                    const allTrending = [
                      { name: "Amul Taaza Toned Milk 500ml", lift: "+34.2% Lift", category: "Dairy & Eggs", icon: "🥛" },
                      { name: "Aashirvaad Chakki Atta 5kg", lift: "+29.8% Lift", category: "Pantry Staples", icon: "🌾" },
                      { name: "Lay's India's Magic Masala", lift: "+26.5% Lift", category: "Snacks", icon: "🥔" },
                      { name: "Crocin Paracetamol 650mg", lift: "+24.1% Lift", category: "Pharmacy", icon: "💊" },
                      { name: "Vim Liquid Gel Lemon 500ml", lift: "+21.4% Lift", category: "Cleaning", icon: "🧽" },
                      { name: "Pampers All Round Pants (M)", lift: "+19.7% Lift", category: "Baby Care", icon: "👶" },
                      { name: "Pedigree Adult Dog Food 1.2kg", lift: "+18.3% Lift", category: "Pet Supplies", icon: "🐶" },
                      { name: "Cadbury Dairy Milk Silk 150g", lift: "+16.9% Lift", category: "Sweets", icon: "🍫" },
                      { name: "Duracell AA Batteries 4-Pack", lift: "+15.2% Lift", category: "Stationery", icon: "🔋" }
                    ];

                    const top5Trending = allTrending.slice(0, 5);
                    const remainingTrending = allTrending.slice(5);

                    return (
                      <>
                        {top5Trending.map((item, idx) => (
                          <div key={idx} style={{ padding: "10px 14px", background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <span style={{ fontSize: 16 }}>{item.icon}</span>
                              <div>
                                <div style={{ fontWeight: 600, fontSize: 13 }}>{item.name}</div>
                                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{item.category}</div>
                              </div>
                            </div>
                            <span style={{ color: "#4C7D4E", fontSize: 12, fontWeight: 700, padding: "4px 8px", background: "var(--sage-bg)", borderRadius: 6 }}>
                              {item.lift}
                            </span>
                          </div>
                        ))}

                        {/* Dropdown for additional trending items */}
                        <div style={{ marginTop: 4, padding: "10px 12px", background: "var(--surface-2)", border: "1px dashed var(--border)", borderRadius: 10 }}>
                          <select
                            value={trendingDropdownSelection}
                            onChange={e => {
                              setTrendingDropdownSelection(e.target.value);
                              if (e.target.value === "SHOW_ALL_TRENDING") setShowAllTrendingDropdown(true);
                            }}
                            className="analyzer-input"
                            style={{ width: "100%", padding: "6px 10px", fontSize: 12, borderRadius: 8, background: "var(--surface)", border: "1px solid var(--border)", cursor: "pointer" }}
                          >
                            <option value="">▼ Select to view more trending products...</option>
                            {remainingTrending.map((t, idx) => (
                              <option key={idx} value={t.name}>
                                {t.icon} {t.name} ({t.lift})
                              </option>
                            ))}
                            <option value="SHOW_ALL_TRENDING">✨ Show All Trending Products</option>
                          </select>
                        </div>

                        {remainingTrending
                          .filter(t => showAllTrendingDropdown || trendingDropdownSelection === "SHOW_ALL_TRENDING" || trendingDropdownSelection === t.name)
                          .map((item, idx) => (
                            <div key={`extra-trend-${idx}`} style={{ padding: "10px 14px", background: "var(--surface-2)", border: "2px solid var(--sage-border, var(--border))", borderRadius: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <span style={{ fontSize: 16 }}>{item.icon}</span>
                                <div>
                                  <div style={{ fontWeight: 600, fontSize: 13 }}>{item.name}</div>
                                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{item.category} (Dropdown Selected)</div>
                                </div>
                              </div>
                              <span style={{ color: "#4C7D4E", fontSize: 12, fontWeight: 700, padding: "4px 8px", background: "var(--sage-bg)", borderRadius: 6 }}>
                                {item.lift}
                              </span>
                            </div>
                          ))}
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- VIEW 4: ASSOCIATIONS --- */}
        {activeNav === "Associations" && (
          <div className="view-container">
            <div className="dashboard-card" style={{ marginBottom: 20 }}>
              <div className="card-header">
                <div className="card-title-group">
                  <h2>Association Rule Mining Explorer</h2>
                  <p>Discover item dependencies using Apriori / FP-Growth parameters</p>
                </div>
                <button className="btn-primary-plum" onClick={() => setShowAddRuleModal(true)}>
                  <Plus size={16} /> Add Custom Rule
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, padding: "16px 20px", background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 14, marginBottom: 20 }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, marginBottom: 2 }}>
                    <span>Minimum Frequency</span>
                    <b>{minSupport.toFixed(2)}</b>
                  </div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>How often the combination appears</div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.50"
                    step="0.01"
                    value={minSupport}
                    onChange={e => setMinSupport(parseFloat(e.target.value))}
                    style={{ width: "100%" }}
                  />
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, marginBottom: 2 }}>
                    <span>Minimum Reliability</span>
                    <b>{minConfidence}%</b>
                  </div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>How likely the relationship is</div>
                  <input
                    type="range"
                    min="50"
                    max="95"
                    step="1"
                    value={minConfidence}
                    onChange={e => setMinConfidence(parseInt(e.target.value))}
                    style={{ width: "100%" }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Search Rule Products</label>
                  <div className="analyzer-input-wrap" style={{ height: 36 }}>
                    <Search size={14} />
                    <input
                      type="text"
                      className="analyzer-input"
                      value={ruleSearchQuery}
                      onChange={e => setRuleSearchQuery(e.target.value)}
                      placeholder="Filter rules..."
                      style={{ padding: "6px 8px" }}
                    />
                  </div>
                </div>
              </div>

              <div className="rules-table-container">
                <table className="rules-table">
                  <thead>
                    <tr>
                      <th>Rule ID</th>
                      <th>Antecedent (If Bought)</th>
                      <th>Consequent (Then Also)</th>
                      <th>Support</th>
                      <th>Confidence</th>
                      <th>Lift Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagedRules.map(rule => (
                      <tr key={rule.id}>
                        <td style={{ color: "var(--muted)" }}>#{rule.id}</td>
                        <td style={{ fontWeight: 600 }}>{rule.antecedent.join(" + ")}</td>
                        <td style={{ fontWeight: 600, color: "var(--gold-text)" }}>{rule.consequent}</td>
                        <td>{rule.support.toFixed(2)}</td>
                        <td>
                          <div className="confidence-bar-cell">
                            <span>{rule.confidence}%</span>
                            <div className="mini-progress-track">
                              <div className="mini-progress-fill" style={{ width: `${rule.confidence}%` }} />
                            </div>
                          </div>
                        </td>
                        <td className="lift-tag">{rule.lift.toFixed(2)}x</td>
                      </tr>
                    ))}
                    {filteredRules.length === 0 && (
                      <tr>
                        <td colSpan={6} style={{ textAlign: "center", padding: 30, color: "var(--muted)" }}>
                          No association rules match the selected Minimum Frequency and Minimum Reliability thresholds.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Rules Table Pagination Bar */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>
                  Showing <b>{filteredRules.length > 0 ? (rulesPage - 1) * RULES_PER_PAGE + 1 : 0}</b> – <b>{Math.min(rulesPage * RULES_PER_PAGE, filteredRules.length)}</b> of <b>{filteredRules.length}</b> mined rules
                  {rules.length !== filteredRules.length && ` (filtered from ${rules.length.toLocaleString()} total rules)`}
                </div>

                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <button
                    className="preset-chip-btn"
                    style={{
                      padding: "6px 14px",
                      fontSize: 12,
                      background: "var(--surface-2)",
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                      opacity: rulesPage <= 1 ? 0.4 : 1,
                      cursor: rulesPage <= 1 ? "not-allowed" : "pointer"
                    }}
                    disabled={rulesPage <= 1}
                    onClick={() => setRulesPage(p => Math.max(1, p - 1))}
                  >
                    ← Previous
                  </button>
                  <span style={{ fontSize: 12, fontWeight: 600, padding: "0 8px", color: "var(--foreground)" }}>
                    Page {rulesPage} of {totalRulesPages}
                  </span>
                  <button
                    className="preset-chip-btn"
                    style={{
                      padding: "6px 14px",
                      fontSize: 12,
                      background: "var(--surface-2)",
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                      opacity: rulesPage >= totalRulesPages ? 0.4 : 1,
                      cursor: rulesPage >= totalRulesPages ? "not-allowed" : "pointer"
                    }}
                    disabled={rulesPage >= totalRulesPages}
                    onClick={() => setRulesPage(p => Math.min(totalRulesPages, p + 1))}
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- VIEW 5: RECOMMENDATIONS & CART BUILDER --- */}
        {activeNav === "Recommendations" && (
          <div className="view-container">
            {/* Top Cart Presets & Summary */}
            <div className="dashboard-card" style={{ marginBottom: 20 }}>
              <div className="card-header">
                <div className="card-title-group">
                  <h2>Construct & Simulate Shopping Cart</h2>
                  <p>Add items from the catalog below to test real-time basket affinity and cross-sell lift</p>
                </div>
              </div>

              {/* Cart Presets */}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
                <span style={{ fontSize: 12, fontWeight: 600, alignSelf: "center", color: "var(--muted)" }}>Load Preset Cart:</span>
                {CART_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    className="preset-chip-btn"
                    style={{ fontSize: 12, padding: "6px 14px" }}
                    onClick={() => loadCartPreset(preset.items)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Cart Items List & Lift Display */}
              <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: 20 }}>
                {/* Cart Active Items */}
                <div style={{ padding: 20, background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <h3 style={{ margin: 0, fontSize: 16 }}>Items in Active Cart ({cartStats.totalItems})</h3>
                    {cart.length > 0 && (
                      <button
                        onClick={clearCart}
                        style={{ fontSize: 11, color: "#D9534F", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}
                      >
                        <Trash2 size={12} /> Clear Cart
                      </button>
                    )}
                  </div>

                  {cart.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "30px 20px", color: "var(--muted)", fontSize: 13 }}>
                      🛒 Your cart is currently empty. Click <b>+ Add to Cart</b> on any product below to start building your basket!
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {cart.map(c => {
                        const info = PRODUCT_MAP[c.name] || { price: 3.49, icon: "📦" };
                        return (
                          <div
                            key={c.name}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              padding: "10px 14px",
                              background: "var(--surface)",
                              border: "1px solid var(--border)",
                              borderRadius: 10
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                              <span style={{ fontSize: 20 }}>{info.icon}</span>
                              <div>
                                <b style={{ fontSize: 13, display: "block" }}>{c.name}</b>
                                <span style={{ fontSize: 11, color: "var(--muted)" }}>{formatPrice(info.price)} each</span>
                              </div>
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                              <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden" }}>
                                <button
                                  onClick={() => updateQty(c.name, -1)}
                                  style={{ padding: "4px 8px", background: "var(--surface-2)" }}
                                >
                                  <Minus size={12} />
                                </button>
                                <span style={{ padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>{c.qty}</span>
                                <button
                                  onClick={() => updateQty(c.name, 1)}
                                  style={{ padding: "4px 8px", background: "var(--surface-2)" }}
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                              <b style={{ fontSize: 13, minWidth: 50, textAlign: "right" }}>
                                {formatPrice(info.price * c.qty)}
                              </b>
                              <button onClick={() => removeFromCart(c.name)} style={{ color: "var(--submuted)" }}>
                                <X size={14} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Cart Analytics & Lift Card */}
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ padding: 20, background: "var(--gold-bg)", border: "1px solid var(--gold-border)", borderRadius: 14 }}>
                    <h3 style={{ margin: "0 0 6px", fontSize: 15, color: "var(--gold-text)" }}>Estimated Basket Value</h3>
                    <div style={{ font: "600 34px 'Lora', Georgia, serif", color: "var(--gold-text)", marginBottom: 6 }}>
                      {formatPrice(cartStats.totalPrice)}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--gold-text)", fontWeight: 500 }}>
                      Projected Order Lift: <b>+{cartStats.projectedLift}%</b>
                    </div>
                  </div>

                  <div style={{ padding: 18, background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 14 }}>
                    <h4 style={{ margin: "0 0 10px", fontSize: 13 }}>Recommended Additions</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      {cartStats.recommendations.map(recName => {
                        const recInfo = PRODUCT_MAP[recName] || { name: recName, icon: "✨", price: 3.99 };
                        return (
                          <div
                            key={recName}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              padding: "8px 10px",
                              background: "var(--surface)",
                              border: "1px solid var(--border)",
                              borderRadius: 8,
                              fontSize: 12
                            }}
                          >
                            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <span>{recInfo.icon}</span> <b>{recName}</b>
                            </span>
                            <button
                              className="btn-primary-plum"
                              style={{ padding: "3px 8px", fontSize: 10, borderRadius: 6 }}
                              onClick={() => addToCart(recName)}
                            >
                              + Add ({formatPrice(recInfo.price)})
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Catalog Grid (Add items to cart) */}
            <div className="dashboard-card">
              <div className="card-header" style={{ marginBottom: 14 }}>
                <div className="card-title-group">
                  <h2>Full Product Catalog</h2>
                  <p>Browse 75+ real-time market products across pharmacy/medicines, personal care, daily essentials, and cleaning</p>
                </div>

                {/* Search Bar */}
                <div className="analyzer-input-wrap" style={{ width: 280, height: 38 }}>
                  <Search size={15} />
                  <input
                    type="text"
                    className="analyzer-input"
                    placeholder="Search 850+ Blinkit & retail products..."
                    value={catalogSearch}
                    onChange={e => setCatalogSearch(e.target.value)}
                  />
                </div>
              </div>

              {/* Category Filter Chips Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", flex: 1 }}>
                  {["All", "Pharmacy & Medicines", "Personal Care", "Household & Cleaning", "Daily Essentials", "Dairy & Eggs", "Bakery & Spreads", "Breakfast", "Pantry & Spices", "Fresh Produce", "Beverages", "Snacks", "Baby Care", "Pet Supplies", "Stationery"].map(cat => (
                    <button
                      key={cat}
                      className={`preset-chip-btn ${catalogCategory === cat ? "active" : ""}`}
                      style={{
                        background: catalogCategory === cat ? "var(--plum)" : "var(--surface-2)",
                        color: catalogCategory === cat ? "#FFFFFF" : "var(--muted)",
                        borderColor: catalogCategory === cat ? "var(--plum)" : "var(--border)",
                        fontWeight: catalogCategory === cat ? 600 : 500,
                        padding: "6px 14px",
                        fontSize: 12
                      }}
                      onClick={() => {
                        setCatalogCategory(cat);
                        setShowAllCatalogItems(false);
                        setSelectedDropdownProduct("");
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>
                  Showing <b>{showAllCatalogItems ? filteredCatalog.length : Math.min(18, filteredCatalog.length)}</b> of <b>{filteredCatalog.length}</b> items
                </div>
              </div>

              {/* Catalog Items Grid (Top 18 items displayed by default) */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat( auto-fill, minmax(180px, 1fr) )", gap: 14 }}>
                {(showAllCatalogItems ? filteredCatalog : filteredCatalog.slice(0, 18)).map(item => {
                  const cartEntry = cart.find(c => c.name === item.name);
                  const isAdded = Boolean(cartEntry);
                  return (
                    <div
                      key={item.name}
                      style={{
                        background: isAdded ? "var(--gold-bg)" : "var(--surface-2)",
                        border: isAdded ? "1px solid var(--gold-border)" : "1px solid var(--border)",
                        borderRadius: 14,
                        padding: 16,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: 8,
                        transition: "all 0.15s ease"
                      }}
                    >
                      <span style={{ fontSize: 32 }}>{item.icon}</span>
                      <b style={{ fontSize: 13, color: "var(--ink)" }}>{item.name}</b>
                      <span style={{ fontSize: 11, color: "var(--muted)", marginTop: -4 }}>{item.sub}</span>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink)", marginTop: 2 }}>
                        {formatPrice(item.price)}
                      </div>

                      {isAdded ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                          <button
                            onClick={() => updateQty(item.name, -1)}
                            style={{ width: 26, height: 26, borderRadius: 6, background: "white", border: "1px solid var(--border)", display: "grid", placeItems: "center" }}
                          >
                            <Minus size={12} />
                          </button>
                          <span style={{ fontSize: 12, fontWeight: 700 }}>{cartEntry.qty}</span>
                          <button
                            onClick={() => updateQty(item.name, 1)}
                            style={{ width: 26, height: 26, borderRadius: 6, background: "white", border: "1px solid var(--border)", display: "grid", placeItems: "center" }}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      ) : (
                        <button
                          className="btn-primary-plum"
                          style={{ marginTop: 4, width: "100%", justifyContent: "center", padding: "6px 12px", fontSize: 11.5, borderRadius: 8 }}
                          onClick={() => addToCart(item.name)}
                        >
                          <Plus size={13} /> Add to Cart
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Dropdown Explorer for Remaining Products (beyond Top 18) */}
              {filteredCatalog.length > 18 && (
                <div style={{
                  marginTop: 20,
                  padding: "16px 20px",
                  background: "var(--surface-2)",
                  border: "1px dashed var(--border)",
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 16
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--plum)", color: "white", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 14 }}>
                      📦
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: "var(--ink)" }}>
                        {filteredCatalog.length - 18} More Products Available in {catalogCategory === "All" ? "Full Catalog" : catalogCategory}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--muted)" }}>
                        Select any item from the dropdown below to view or add directly to cart
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    {/* Dropdown Selector for remaining items */}
                    <select
                      className="analyzer-input"
                      value={selectedDropdownProduct}
                      style={{
                        padding: "8px 14px",
                        borderRadius: 10,
                        border: "1px solid var(--border)",
                        background: "var(--surface)",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "var(--ink)",
                        maxWidth: 320
                      }}
                      onChange={(e) => {
                        const selectedVal = e.target.value;
                        setSelectedDropdownProduct(selectedVal);
                        if (selectedVal) {
                          addToCart(selectedVal);
                          setSelectedDropdownProduct("");
                        }
                      }}
                    >
                      <option value="">▼ Select from remaining {filteredCatalog.length - 18} products...</option>
                      {filteredCatalog.slice(18).map(item => (
                        <option key={item.name} value={item.name}>
                          {item.icon} {item.name} — {formatPrice(item.price)} ({item.category})
                        </option>
                      ))}
                    </select>

                    {/* Toggle Button to Expand / Collapse Grid */}
                    <button
                      type="button"
                      className="btn-primary-plum"
                      style={{ padding: "8px 16px", fontSize: 12, borderRadius: 10 }}
                      onClick={() => setShowAllCatalogItems(!showAllCatalogItems)}
                    >
                      {showAllCatalogItems ? "Collapse to Top 18 ▲" : `Show All ${filteredCatalog.length} in Grid ▼`}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- VIEW 6: SETTINGS --- */}
        {activeNav === "Settings" && (
          <div className="view-container">
            <div className="dashboard-card" style={{ marginBottom: 20 }}>
              <div className="card-header" style={{ marginBottom: 16 }}>
                <div className="card-title-group">
                  <h2>Store & Intelligence Settings</h2>
                  <p>Configure retail store branch, multi-currency system, NLP precision thresholds, and cross-sell rules</p>
                </div>
                <button
                  className="btn-primary-plum"
                  onClick={() => setShowSettingsModal(true)}
                >
                  <Sliders size={16} /> Open Settings Modal
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
                {/* Branch & Currency settings card */}
                <div style={{ padding: 20, background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 14 }}>
                  <h3 style={{ margin: "0 0 14px", fontSize: 16, display: "flex", alignItems: "center", gap: 8 }}>
                    <span>🏪</span> Store Branch & System Currency
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <div>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Connected Store Branch</label>
                      <select
                        className="analyzer-input"
                        style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--border)", borderRadius: 10, background: "var(--surface)", fontSize: 13 }}
                        value={storeName}
                        onChange={e => handleStoreChange(e.target.value)}
                      >
                        {(STORE_BRANCHES[selectedCurrency] || STORE_BRANCHES.USD).map(branch => (
                          <option key={branch} value={branch}>
                            {branch}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Active System Currency</label>
                      <select
                        className="analyzer-input"
                        style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--border)", borderRadius: 10, background: "var(--surface)", fontSize: 13 }}
                        value={selectedCurrency}
                        onChange={e => handleCurrencyChange(e.target.value)}
                      >
                        {Object.keys(CURRENCIES).map(code => (
                          <option key={code} value={code}>
                            {CURRENCIES[code].flag} {CURRENCIES[code].name} ({CURRENCIES[code].symbol})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* NLP & Intelligence Settings Card */}
                <div style={{ padding: 20, background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 14 }}>
                  <h3 style={{ margin: "0 0 14px", fontSize: 16, display: "flex", alignItems: "center", gap: 8 }}>
                    <span>🧠</span> NLP Model & Rule Thresholds
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <div>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Relio NLP Model Precision</label>
                      <select
                        className="analyzer-input"
                        style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--border)", borderRadius: 10, background: "var(--surface)", fontSize: 13 }}
                        value={nlpSensitivity}
                        onChange={e => {
                          setNlpSensitivity(e.target.value);
                          triggerToast(`🧠 NLP Engine mode updated`);
                        }}
                      >
                        <option value="High Precision (94%)">Transformer v2.4 — High Precision (94% Accuracy)</option>
                        <option value="Standard Engine (88%)">Fast Apriori Matcher — Balanced (88% Accuracy)</option>
                      </select>
                    </div>

                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, marginBottom: 2 }}>
                        <span>Minimum Frequency</span>
                        <b>{minSupport.toFixed(2)}</b>
                      </div>
                      <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>How often the combination appears</div>
                      <input
                        type="range"
                        min="0.05"
                        max="0.50"
                        step="0.01"
                        value={minSupport}
                        onChange={e => setMinSupport(parseFloat(e.target.value))}
                        style={{ width: "100%" }}
                      />
                    </div>

                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, marginBottom: 2 }}>
                        <span>Minimum Reliability</span>
                        <b>{minConfidence}%</b>
                      </div>
                      <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>How likely the relationship is</div>
                      <input
                        type="range"
                        min="50"
                        max="95"
                        step="1"
                        value={minConfidence}
                        onChange={e => setMinConfidence(parseInt(e.target.value))}
                        style={{ width: "100%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature Toggles Card */}
              <div style={{ padding: 20, background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <b style={{ fontSize: 14, display: "block" }}>Quick Configuration Controls</b>
                  <span style={{ fontSize: 12, color: "var(--muted)" }}>Toggle auto-cross-sell triggers and system notifications</span>
                </div>
                <div style={{ display: "flex", gap: 20 }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>
                    <input
                      type="checkbox"
                      checked={autoCrossSell}
                      onChange={e => {
                        setAutoCrossSell(e.target.checked);
                        triggerToast(e.target.checked ? "✓ Auto-Cross-Sell Enabled" : "Disabled Auto-Cross-Sell");
                      }}
                      style={{ width: 16, height: 16, accentColor: "var(--plum)" }}
                    />
                    <span>Auto-Cross-Sell</span>
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>
                    <input
                      type="checkbox"
                      checked={enableToasts}
                      onChange={e => setEnableToasts(e.target.checked)}
                      style={{ width: 16, height: 16, accentColor: "var(--plum)" }}
                    />
                    <span>Notifications</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* --- CART DRAWER MODAL --- */}
      {showCartDrawer && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            zIndex: 300,
            display: "flex",
            justifyContent: "flex-end",
            backdropFilter: "blur(4px)",
            animation: "fadeIn 0.2s ease"
          }}
          onClick={() => setShowCartDrawer(false)}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 420,
              background: "var(--surface)",
              height: "100%",
              boxShadow: "-10px 0 30px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
              padding: "24px 20px"
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid var(--border)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <ShoppingBag size={20} style={{ color: "var(--gold-text)" }} />
                <h3 style={{ margin: 0, fontSize: 18 }}>Shopping Cart ({cartStats.totalItems})</h3>
              </div>
              <button onClick={() => setShowCartDrawer(false)}><X size={20} /></button>
            </div>

            {/* Quick Bundles & Instant Item Adder */}
            <div style={{ padding: "10px 0", borderBottom: "1px solid var(--border)", marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>
                ⚡ Quick Bundles & Fast Add
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
                <button
                  onClick={() => loadCartPreset(["Milk", "Bread", "Butter", "Eggs", "Jam", "Coffee", "Orange Juice", "Pancakes", "Bacon"], "Breakfast Grand")}
                  style={{ padding: "5px 9px", fontSize: 11, borderRadius: 8, background: "var(--surface-2)", border: "1px solid var(--border)", cursor: "pointer", fontWeight: 500 }}
                >
                  🥞 Breakfast (9)
                </button>
                <button
                  onClick={() => loadCartPreset(["Pasta", "Tomato Sauce", "Parmesan Cheese", "Garlic", "Garlic Bread", "Olive Oil", "Wine"], "Italian Feast")}
                  style={{ padding: "5px 9px", fontSize: 11, borderRadius: 8, background: "var(--surface-2)", border: "1px solid var(--border)", cursor: "pointer", fontWeight: 500 }}
                >
                  🍝 Italian (7)
                </button>
                <button
                  onClick={() => loadCartPreset(["Chips", "Cola", "Peanuts", "Salsa", "Guacamole", "Beer", "Chocolate"], "Party Pack")}
                  style={{ padding: "5px 9px", fontSize: 11, borderRadius: 8, background: "var(--surface-2)", border: "1px solid var(--border)", cursor: "pointer", fontWeight: 500 }}
                >
                  🎉 Party (7)
                </button>
                <button
                  onClick={clearCart}
                  style={{ padding: "5px 9px", fontSize: 11, borderRadius: 8, background: "#fee2e2", color: "#b91c1c", border: "1px solid #fca5a5", cursor: "pointer", fontWeight: 500 }}
                >
                  🗑️ Clear
                </button>
              </div>

              {/* Quick item chips */}
              <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4 }}>
                {["Coffee", "Sugar", "Donuts", "Croissant", "Bacon", "Tea", "Chocolate", "Honey", "Yogurt"].map(item => (
                  <button
                    key={item}
                    onClick={() => addToCart(item)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      padding: "4px 10px",
                      fontSize: 11,
                      borderRadius: 20,
                      background: "white",
                      border: "1px solid var(--border)",
                      whiteSpace: "nowrap",
                      cursor: "pointer",
                      fontWeight: 500
                    }}
                  >
                    <span>{PRODUCT_MAP[item]?.icon}</span> +{item}
                  </button>
                ))}
              </div>
            </div>

            {/* Drawer Cart List */}
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, paddingRight: 4 }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "50px 20px", color: "var(--muted)", fontSize: 13 }}>
                  🛒 Your cart is currently empty.<br />Click any product chip above to add items!
                </div>
              ) : (
                cart.map(c => {
                  const info = PRODUCT_MAP[c.name] || { price: 3.49, icon: "📦" };
                  return (
                    <div
                      key={c.name}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: 12,
                        background: "var(--surface-2)",
                        border: "1px solid var(--border)",
                        borderRadius: 12
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 24 }}>{info.icon}</span>
                        <div>
                          <b style={{ fontSize: 13, display: "block" }}>{c.name}</b>
                          <span style={{ fontSize: 11, color: "var(--muted)" }}>{formatPrice(info.price)} each</span>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: 8, background: "white", overflow: "hidden" }}>
                          <button onClick={() => updateQty(c.name, -1)} style={{ padding: "4px 8px", background: "none", border: "none", cursor: "pointer" }}><Minus size={11} /></button>
                          <span style={{ padding: "2px 8px", fontSize: 12, fontWeight: 700 }}>{c.qty}</span>
                          <button onClick={() => updateQty(c.name, 1)} style={{ padding: "4px 8px", background: "none", border: "none", cursor: "pointer" }}><Plus size={11} /></button>
                        </div>
                        <b style={{ fontSize: 13, minWidth: 45, textAlign: "right" }}>{formatPrice(info.price * c.qty)}</b>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Drawer Footer & Cross-sell */}
            {cart.length > 0 && (
              <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid var(--border)" }}>
                {/* Recommended Add-on */}
                {cartStats.recommendations.length > 0 && (
                  <div style={{ marginBottom: 14, background: "var(--gold-bg)", padding: 12, borderRadius: 10, border: "1px solid var(--gold-border)" }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "var(--gold-text)", marginBottom: 6 }}>
                      💡 FREQUENTLY BOUGHT TOGETHER:
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 12.5, fontWeight: 600 }}>
                        {PRODUCT_MAP[cartStats.recommendations[0]]?.icon} {cartStats.recommendations[0]}
                      </span>
                      <button
                        style={{ padding: "6px 12px", fontSize: 11, borderRadius: 6, background: "var(--gold-text)", color: "white", fontWeight: 600, cursor: "pointer", border: "none" }}
                        onClick={() => addToCart(cartStats.recommendations[0])}
                      >
                        + Add ({formatPrice(PRODUCT_MAP[cartStats.recommendations[0]]?.price)})
                      </button>
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span style={{ fontSize: 14, color: "var(--muted)" }}>Total Order Value:</span>
                  <b style={{ font: "600 22px 'Lora', Georgia, serif", color: "var(--ink)" }}>{formatPrice(cartStats.totalPrice)}</b>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <button
                    className="btn-primary-plum"
                    style={{ justifyContent: "center", height: 42 }}
                    onClick={syncCartToNLP}
                  >
                    <Brain size={16} /> Analyze in Relio NLP
                  </button>

                  <button
                    style={{
                      height: 40,
                      borderRadius: 10,
                      background: "#2E7D32",
                      color: "white",
                      fontWeight: 600,
                      fontSize: 13,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      cursor: "pointer",
                      border: "none"
                    }}
                    onClick={handleCheckout}
                  >
                    <Check size={16} /> Checkout Order ({formatPrice(cartStats.totalPrice)})
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- ADD CUSTOM RULE MODAL --- */}
      {showAddRuleModal && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.4)",
          display: "grid",
          placeItems: "center",
          zIndex: 200,
          backdropFilter: "blur(4px)"
        }}>
          <div style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 16,
            padding: 28,
            width: "90%",
            maxWidth: 460,
            boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 18 }}>Add Custom Association Rule</h3>
              <button onClick={() => setShowAddRuleModal(false)}><X size={18} /></button>
            </div>

            <form onSubmit={handleAddRule}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                  Antecedents (If customer buys... comma separated)
                </label>
                <input
                  type="text"
                  className="analyzer-input"
                  style={{ border: "1px solid var(--border)", borderRadius: 10, padding: 10 }}
                  value={newAntecedents}
                  onChange={e => setNewAntecedents(e.target.value)}
                  placeholder="E.g., Wine, Cheese"
                  required
                />
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                  Consequent (Then also buys...)
                </label>
                <input
                  type="text"
                  className="analyzer-input"
                  style={{ border: "1px solid var(--border)", borderRadius: 10, padding: 10 }}
                  value={newConsequent}
                  onChange={e => setNewConsequent(e.target.value)}
                  placeholder="E.g., Crackers"
                  required
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                <button
                  type="button"
                  onClick={() => setShowAddRuleModal(false)}
                  style={{ padding: "8px 16px", borderRadius: 10, border: "1px solid var(--border)", fontSize: 13 }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary-plum">
                  Save Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- CHECKOUT CONFIRMATION RECEIPT MODAL --- */}
      {showCheckoutModal && checkoutData && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
          display: "grid",
          placeItems: "center",
          zIndex: 300,
          backdropFilter: "blur(4px)"
        }}>
          <div style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 16,
            padding: 28,
            width: "90%",
            maxWidth: 440,
            boxShadow: "0 25px 50px rgba(0,0,0,0.2)"
          }}>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ width: 50, height: 50, borderRadius: 25, background: "#E8F5E9", color: "#2E7D32", display: "grid", placeItems: "center", margin: "0 auto 12px" }}>
                <Check size={28} />
              </div>
              <h3 style={{ margin: "0 0 4px", fontSize: 20 }}>Order Completed!</h3>
              <p style={{ margin: 0, fontSize: 12, color: "var(--muted)" }}>Transaction ID: <b>#{checkoutData.orderId}</b></p>
            </div>

            <div style={{ background: "var(--surface-2)", padding: 14, borderRadius: 12, border: "1px solid var(--border)", marginBottom: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--muted)", marginBottom: 10 }}>Purchased Basket Summary</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 160, overflowY: "auto" }}>
                {checkoutData.items.map(item => {
                  const info = PRODUCT_MAP[item.name] || { price: 3.49, icon: "📦" };
                  return (
                    <div key={item.name} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                      <span>{info.icon} {item.name} x{item.qty}</span>
                      <b>{formatPrice(info.price * item.qty)}</b>
                    </div>
                  );
                })}
              </div>
              <div style={{ borderTop: "1px solid var(--border)", marginTop: 12, paddingTop: 10, display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span>Total Paid:</span>
                <b style={{ color: "var(--ink)" }}>{formatPrice(checkoutData.totalPrice)}</b>
              </div>
            </div>

            <div style={{ background: "var(--gold-bg)", border: "1px solid var(--gold-border)", padding: 12, borderRadius: 10, marginBottom: 20, textAlign: "center" }}>
              <div style={{ fontSize: 12, color: "var(--gold-text)", fontWeight: 600 }}>
                🚀 Relio Cross-Sell Lift Projected: <b>+{checkoutData.lift}%</b>
              </div>
            </div>

            <button
              className="btn-primary-plum"
              style={{ width: "100%", justifyContent: "center", height: 42 }}
              onClick={() => setShowCheckoutModal(false)}
            >
              Done & Return to Dashboard
            </button>
          </div>
        </div>
      )}

      {/* --- STORE & INTELLIGENCE SETTINGS MODAL --- */}
      {showSettingsModal && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.45)",
          display: "grid",
          placeItems: "center",
          zIndex: 400,
          backdropFilter: "blur(5px)"
        }}>
          <div style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 16,
            padding: 28,
            width: "90%",
            maxWidth: 500,
            boxShadow: "0 25px 50px rgba(0,0,0,0.2)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, paddingBottom: 12, borderBottom: "1px solid var(--border)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Sliders size={20} style={{ color: "var(--gold-text)" }} />
                <h3 style={{ margin: 0, fontSize: 18 }}>Store & Intelligence Settings</h3>
              </div>
              <button onClick={() => setShowSettingsModal(false)}><X size={18} /></button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16, maxHeight: 420, overflowY: "auto", paddingRight: 4 }}>
              {/* Store Location */}
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Connected Store Branch</label>
                <select
                  className="analyzer-input"
                  style={{ width: "100%", padding: "8px 12px", border: "1px solid var(--border)", borderRadius: 10, background: "var(--surface-2)", fontSize: 13 }}
                  value={storeName}
                  onChange={e => handleStoreChange(e.target.value)}
                >
                  {(STORE_BRANCHES[selectedCurrency] || STORE_BRANCHES.USD).map(branch => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </div>

              {/* System Currency */}
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Active System Currency</label>
                <select
                  className="analyzer-input"
                  style={{ width: "100%", padding: "8px 12px", border: "1px solid var(--border)", borderRadius: 10, background: "var(--surface-2)", fontSize: 13 }}
                  value={selectedCurrency}
                  onChange={e => handleCurrencyChange(e.target.value)}
                >
                  {Object.keys(CURRENCIES).map(code => (
                    <option key={code} value={code}>
                      {CURRENCIES[code].flag} {CURRENCIES[code].name} ({CURRENCIES[code].symbol})
                    </option>
                  ))}
                </select>
              </div>

              {/* NLP Model Mode */}
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Relio NLP Engine Precision</label>
                <select
                  className="analyzer-input"
                  style={{ width: "100%", padding: "8px 12px", border: "1px solid var(--border)", borderRadius: 10, background: "var(--surface-2)", fontSize: 13 }}
                  value={nlpSensitivity}
                  onChange={e => setNlpSensitivity(e.target.value)}
                >
                  <option value="High Precision (94%)">Transformer v2.4 — High Precision (94% Accuracy)</option>
                  <option value="Standard Engine (88%)">Fast Apriori Matcher — Balanced (88% Accuracy)</option>
                </select>
              </div>

              {/* Frequency & Reliability Thresholds */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, marginBottom: 2 }}>
                  <span>Minimum Frequency</span>
                  <b>{minSupport.toFixed(2)}</b>
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>How often the combination appears</div>
                <input
                  type="range"
                  min="0.05"
                  max="0.50"
                  step="0.01"
                  value={minSupport}
                  onChange={e => setMinSupport(parseFloat(e.target.value))}
                  style={{ width: "100%" }}
                />
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, marginBottom: 2 }}>
                  <span>Minimum Reliability</span>
                  <b>{minConfidence}%</b>
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>How likely the relationship is</div>
                <input
                  type="range"
                  min="50"
                  max="95"
                  step="1"
                  value={minConfidence}
                  onChange={e => setMinConfidence(parseInt(e.target.value))}
                  style={{ width: "100%" }}
                />
              </div>

              {/* Feature Toggles */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 10, borderTop: "1px solid var(--border)" }}>
                <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>
                  <span>Auto-Cross-Sell Recommendations</span>
                  <input
                    type="checkbox"
                    checked={autoCrossSell}
                    onChange={e => setAutoCrossSell(e.target.checked)}
                    style={{ width: 16, height: 16, accentColor: "var(--plum)" }}
                  />
                </label>

                <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>
                  <span>System Toast Notifications</span>
                  <input
                    type="checkbox"
                    checked={enableToasts}
                    onChange={e => setEnableToasts(e.target.checked)}
                    style={{ width: 16, height: 16, accentColor: "var(--plum)" }}
                  />
                </label>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 24, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
              <button
                onClick={() => setShowSettingsModal(false)}
                style={{ padding: "8px 18px", borderRadius: 10, border: "1px solid var(--border)", fontSize: 13, background: "var(--surface-2)", cursor: "pointer" }}
              >
                Cancel
              </button>
              <button
                className="btn-primary-plum"
                onClick={() => {
                  setShowSettingsModal(false);
                  triggerToast(`⚙️ Store Settings saved for ${storeName}!`);
                }}
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- CONFIDENCE BREAKDOWN EXPLANATION MODAL --- */}
      {showConfidenceModal && activeAnalysis.breakdown && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.45)",
            backdropFilter: "blur(4px)",
            zIndex: 400,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20
          }}
          onClick={() => setShowConfidenceModal(false)}
        >
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 20,
              width: "100%",
              maxWidth: 540,
              padding: 24,
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              animation: "modalFadeIn 0.2s ease"
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--plum)", fontWeight: 700, fontSize: 12, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                  <Brain size={16} />
                  <span>NLP Confidence Breakdown</span>
                </div>
                <h2 style={{ fontFamily: "Lora, serif", fontSize: 22, color: "var(--foreground)", marginTop: 4 }}>
                  Why Confidence is {activeAnalysis.confidence}%?
                </h2>
              </div>
              <button
                onClick={() => setShowConfidenceModal(false)}
                style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", padding: 4 }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ background: "var(--gold-bg)", border: "1px solid var(--gold-border)", borderRadius: 12, padding: 14, marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: "var(--gold-text)", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
                <Sparkles size={15} />
                <span>Transaction Text Analyzed</span>
              </div>
              <div style={{ fontSize: 14, fontFamily: "Lora, serif", fontStyle: "italic", color: "var(--foreground)" }}>
                "{activeAnalysis.transaction}"
              </div>
            </div>

            {/* Score Factors */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
              <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 12, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "var(--foreground)" }}>
                    📦 Catalog Product Entity Recognition
                  </span>
                  <b style={{ color: "#2e7d32", fontSize: 13 }}>+{activeAnalysis.breakdown.catalogMatchScore}%</b>
                </div>
                <p style={{ fontSize: 12, color: "var(--muted)", margin: 0 }}>
                  Extracted {activeAnalysis.products.length} catalog product{activeAnalysis.products.length > 1 ? 's' : ''} (<b>{activeAnalysis.products.join(", ")}</b>). Direct database match weight applied.
                </p>
              </div>

              <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 12, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "var(--foreground)" }}>
                    🔗 Apriori Rule Co-occurrence Density
                  </span>
                  <b style={{ color: "#2e7d32", fontSize: 13 }}>+{activeAnalysis.breakdown.ruleDensityScore}%</b>
                </div>
                <p style={{ fontSize: 12, color: "var(--muted)", margin: 0 }}>
                  High basket correlation with active Association Rules. Historical support & lift metrics validate item grouping.
                </p>
              </div>

              <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 12, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "var(--foreground)" }}>
                    🧠 Transformer Intent Vector Alignment
                  </span>
                  <b style={{ color: "#2e7d32", fontSize: 13 }}>+{activeAnalysis.breakdown.transformerScore}%</b>
                </div>
                <p style={{ fontSize: 12, color: "var(--muted)", margin: 0 }}>
                  Cosine similarity vector strongly aligned with <b>{activeAnalysis.intent}</b> classification model.
                </p>
              </div>

              {activeAnalysis.breakdown.ambiguityDeduction > 0 && (
                <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 12, padding: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "var(--foreground)" }}>
                      🔍 Natural Language Noise Variance
                    </span>
                    <b style={{ color: "#c62828", fontSize: 13 }}>-{activeAnalysis.breakdown.ambiguityDeduction}%</b>
                  </div>
                  <p style={{ fontSize: 12, color: "var(--muted)", margin: 0 }}>
                    Minor deduction for conversational stop-words and non-catalog phrasing.
                  </p>
                </div>
              )}
            </div>

            {/* Total Summary Box */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", background: "var(--gold-bg)", border: "1px solid var(--gold-border)", borderRadius: 12, marginBottom: 20 }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.04em", color: "var(--gold-text)", textTransform: "uppercase" }}>Calculated Confidence Rating</span>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--foreground)", marginTop: 2 }}>
                  Total NLP Precision Score
                </div>
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "var(--plum)", fontFamily: "Lora, serif" }}>
                {activeAnalysis.confidence}%
              </div>
            </div>

            <button
              style={{
                width: "100%",
                padding: "12px 16px",
                background: "var(--plum)",
                color: "#ffffff",
                border: "none",
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer"
              }}
              onClick={() => setShowConfidenceModal(false)}
            >
              Understand & Close Breakdown
            </button>
          </div>
        </div>
      )}

      {/* --- FLOATING TOAST NOTIFICATION BANNER --- */}
      {toastMessage && (
        <div style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 9999,
          background: "#1E1E1E",
          color: "white",
          padding: "12px 20px",
          borderRadius: 10,
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontSize: 13,
          fontWeight: 600
        }}>
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage("")} style={{ color: "#888", background: "none", border: "none", cursor: "pointer" }}>
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}