"use strict";

const STORAGE_KEY = "labelLensLatestAnalysis";

const demoProducts = [
  {
    id: "choco-crunch",
    productName: "Choco Crunch Cereal", 
    brandName: "Sunrise Pantry",
    servingSize: 30,
    servingsPerPacket: 4,
    calories: 122,
    sugar: 13,
    sodium: 180,
    saturatedFat: 1.8,
    protein: 4,
    fibre: 2.5,
    ingredients: "Whole grain wheat, sugar, cocoa powder, glucose syrup, maltodextrin, milk solids, whey powder, salt, emulsifier, artificial flavours, vitamins and minerals. Contains gluten and milk."
  },
  {
    id: "protein-oats",
    productName: "Protein Oats Mix",
    brandName: "FitBowl Foods",
    servingSize: 50,
    servingsPerPacket: 5,
    calories: 214,
    sugar: 4.5,
    sodium: 260,
    saturatedFat: 2.2,
    protein: 14,
    fibre: 6.5,
    ingredients: "Rolled oats, soy protein isolate, almonds, cashews, oat fibre, stabilizer, natural flavour, cinnamon, salt and mixed seeds. Contains oats, soy and tree nuts."
  },
  {
    id: "masala-chips",
    productName: "Masala Chips",
    brandName: "CrispKart",
    servingSize: 28,
    servingsPerPacket: 4.5,
    calories: 156,
    sugar: 1.2,
    sodium: 520,
    saturatedFat: 6.2,
    protein: 2.1,
    fibre: 1.3,
    ingredients: "Potatoes, palm oil, rice flour, salt, spices, sugar, monosodium glutamate (INS 621), artificial flavours, acidity regulator, preservative and permitted artificial colours."
  }
];

const ingredientDictionary = [
  {
    id: "sugar",
    name: "Sugar",
    aliases: ["sugar", "sucrose", "cane sugar"],
    explanation: "A sweet carbohydrate used to add sweetness and energy.",
    usedFor: "Manufacturers use it for sweetness, browning, flavour balance and texture.",
    note: "The amount matters, so review both per-serving and full-packet sugar values."
  },
  {
    id: "glucose-syrup",
    name: "Glucose syrup",
    aliases: ["glucose syrup", "liquid glucose"],
    explanation: "A syrup made from starch that provides sweetness and helps texture.",
    usedFor: "It can keep products soft, glossy or chewy.",
    note: "It is another source of added carbohydrate on the ingredient list."
  },
  {
    id: "hfcs",
    name: "High-fructose corn syrup",
    aliases: ["high fructose corn syrup", "high-fructose corn syrup", "hfcs"],
    explanation: "A corn-based sweetener used in some processed foods and drinks.",
    usedFor: "Manufacturers use it to sweeten products and maintain consistency.",
    note: "Check the nutrition panel to understand the total sugar amount."
  },
  {
    id: "maltodextrin",
    name: "Maltodextrin",
    aliases: ["maltodextrin"],
    explanation: "A processed carbohydrate commonly used to improve texture, thickness or sweetness.",
    usedFor: "It can add body, carry flavours or help powdered products mix smoothly.",
    note: "It is not automatically a concern, but it is useful to recognize it as a refined carbohydrate."
  },
  {
    id: "palm-oil",
    name: "Palm oil",
    aliases: ["palm oil", "palmolein", "palm olein"],
    explanation: "A plant oil often used in snacks, biscuits and fried foods.",
    usedFor: "It helps create crispness, mouthfeel and longer shelf life.",
    note: "Review saturated fat values when palm oil appears in a product."
  },
  {
    id: "hydrogenated-oil",
    name: "Hydrogenated oil",
    aliases: ["hydrogenated oil", "partially hydrogenated oil", "hydrogenated vegetable oil"],
    explanation: "Oil that has been processed to change its texture and stability.",
    usedFor: "Manufacturers may use it to improve firmness, spreadability or shelf life.",
    note: "Check the nutrition facts panel for fat details and serving quantity."
  },
  {
    id: "milk-solids",
    name: "Milk solids",
    aliases: ["milk solids", "milk powder", "skimmed milk powder", "milk"],
    explanation: "Dried components of milk, usually added for flavour, texture or nutrition.",
    usedFor: "They can add creaminess, dairy flavour and structure.",
    note: "This may matter for people avoiding milk or following a vegan preference."
  },
  {
    id: "whey",
    name: "Whey",
    aliases: ["whey", "whey powder", "whey protein"],
    explanation: "A milk-derived protein often used in snacks, cereals and protein products.",
    usedFor: "It can increase protein content and improve texture.",
    note: "This is milk-related and should be checked carefully by people avoiding dairy."
  },
  {
    id: "casein",
    name: "Casein",
    aliases: ["casein", "caseinate", "sodium caseinate", "calcium caseinate"],
    explanation: "A milk protein used for texture, protein content and stability.",
    usedFor: "It can help products thicken, bind or feel creamy.",
    note: "This is milk-related and may conflict with dairy avoidance."
  },
  {
    id: "soy-lecithin",
    name: "Soy lecithin",
    aliases: ["soy lecithin", "soya lecithin", "lecithin"],
    explanation: "An emulsifier commonly made from soy that helps ingredients mix evenly.",
    usedFor: "It helps blend oil and water-based ingredients and improves texture.",
    note: "People avoiding soy should confirm details on the original packet."
  },
  {
    id: "msg",
    name: "Monosodium glutamate",
    aliases: ["monosodium glutamate", "msg"],
    explanation: "A flavour enhancer that adds a savoury taste.",
    usedFor: "Manufacturers use it to strengthen savoury flavour in snacks and seasonings.",
    note: "It is listed so users can identify flavour enhancers transparently."
  },
  {
    id: "ins-621",
    name: "INS 621",
    aliases: ["ins 621", "e621", "e 621"],
    explanation: "INS 621 is another label code for monosodium glutamate.",
    usedFor: "It is used as a flavour enhancer in savoury foods.",
    note: "Ingredient codes can be confusing, so this prototype translates common ones."
  },
  {
    id: "artificial-colours",
    name: "Artificial colours",
    aliases: ["artificial colours", "artificial colors", "permitted artificial colours", "permitted synthetic food colours"],
    explanation: "Colours added to make a product look more consistent or appealing.",
    usedFor: "They help maintain a recognizable colour between batches.",
    note: "The packet may list specific colour names or INS numbers."
  },
  {
    id: "artificial-flavours",
    name: "Artificial flavours",
    aliases: ["artificial flavours", "artificial flavors", "nature identical flavour", "nature identical flavor"],
    explanation: "Flavouring substances added to create or strengthen a taste.",
    usedFor: "They help products maintain a consistent flavour profile.",
    note: "This is informational; it does not automatically describe overall product quality."
  },
  {
    id: "preservatives",
    name: "Preservatives",
    aliases: ["preservative", "preservatives"],
    explanation: "Ingredients used to slow spoilage and extend shelf life.",
    usedFor: "They help products stay stable during transport and storage.",
    note: "Specific preservatives may also be listed by name or INS number."
  },
  {
    id: "sodium-benzoate",
    name: "Sodium benzoate",
    aliases: ["sodium benzoate"],
    explanation: "A preservative commonly used in acidic foods and beverages.",
    usedFor: "It helps reduce spoilage and maintain shelf life.",
    note: "Always review the original label for exact quantities and context."
  },
  {
    id: "ins-211",
    name: "INS 211",
    aliases: ["ins 211", "e211", "e 211"],
    explanation: "INS 211 is another label code for sodium benzoate.",
    usedFor: "It is used as a preservative in some packaged foods and drinks.",
    note: "This prototype translates common label codes into plain language."
  },
  {
    id: "emulsifier",
    name: "Emulsifier",
    aliases: ["emulsifier", "emulsifiers"],
    explanation: "An ingredient that helps oil and water-based ingredients stay mixed.",
    usedFor: "It improves texture, stability and appearance.",
    note: "The label may list a specific emulsifier name or code."
  },
  {
    id: "stabilizer",
    name: "Stabilizer",
    aliases: ["stabilizer", "stabiliser", "stabilizers", "stabilisers"],
    explanation: "An ingredient used to help a product keep its texture and consistency.",
    usedFor: "It helps prevent separation or texture changes during storage.",
    note: "This is common in sauces, dairy-style products, drinks and mixes."
  },
  {
    id: "peanuts",
    name: "Peanuts",
    aliases: ["peanut", "peanuts", "groundnut", "groundnuts"],
    explanation: "A legume used for flavour, protein, crunch or paste texture.",
    usedFor: "Manufacturers use peanuts in snacks, sweets, spreads and mixes.",
    note: "This is a possible allergen keyword. Confirm using the original packaging."
  },
  {
    id: "almonds",
    name: "Almonds",
    aliases: ["almond", "almonds"],
    explanation: "A tree nut used for flavour, crunch and nutrition.",
    usedFor: "Almonds can add texture, taste and fat content.",
    note: "This may matter for people avoiding tree nuts."
  },
  {
    id: "cashews",
    name: "Cashews",
    aliases: ["cashew", "cashews"],
    explanation: "A tree nut often used for creaminess, crunch or flavour.",
    usedFor: "Cashews can improve texture in snacks, sweets and mixes.",
    note: "This may matter for people avoiding tree nuts."
  },
  {
    id: "gluten",
    name: "Gluten",
    aliases: ["gluten"],
    explanation: "A protein found in wheat and related grains.",
    usedFor: "It can provide structure, chewiness and texture.",
    note: "People avoiding gluten should confirm the original packaging and certification."
  },
  {
    id: "wheat",
    name: "Wheat",
    aliases: ["wheat", "whole wheat", "wheat flour", "atta"],
    explanation: "A grain used in many cereals, biscuits, noodles and bakery products.",
    usedFor: "It provides structure, texture and carbohydrate content.",
    note: "Wheat may matter for people avoiding gluten or wheat."
  },
  {
    id: "oats",
    name: "Oats",
    aliases: ["oat", "oats", "rolled oats", "oat fibre", "oat fiber"],
    explanation: "A grain commonly used in breakfast mixes and snack products.",
    usedFor: "Oats add texture, fibre and a mild grain flavour.",
    note: "People with gluten concerns should check whether the oats are certified gluten-free."
  }
];

const allergenRules = [
  {
    id: "milk",
    label: "Milk-related ingredients",
    aliases: ["milk", "milk solids", "milk powder", "whey", "casein", "caseinate"],
    preferenceKey: "avoidMilk",
    preferenceLabel: "Avoid milk"
  },
  {
    id: "peanuts",
    label: "Peanuts",
    aliases: ["peanut", "peanuts", "groundnut", "groundnuts"],
    preferenceKey: "avoidPeanuts",
    preferenceLabel: "Avoid peanuts"
  },
  {
    id: "treeNuts",
    label: "Tree nuts",
    aliases: ["almond", "almonds", "cashew", "cashews"],
    preferenceKey: "avoidTreeNuts",
    preferenceLabel: "Avoid tree nuts"
  },
  {
    id: "soy",
    label: "Soy",
    aliases: ["soy", "soya", "soy lecithin", "soy protein", "soya lecithin"],
    preferenceKey: "avoidSoy",
    preferenceLabel: "Avoid soy"
  },
  {
    id: "gluten",
    label: "Wheat or gluten",
    aliases: ["wheat", "gluten", "whole wheat", "wheat flour", "atta"],
    preferenceKey: "avoidGluten",
    preferenceLabel: "Avoid gluten"
  }
];

const nutritionMetrics = [
  { key: "calories", label: "Calories", unit: "kcal" },
  { key: "sugar", label: "Sugar", unit: "g" },
  { key: "sodium", label: "Sodium", unit: "mg" },
  { key: "saturatedFat", label: "Saturated fat", unit: "g" },
  { key: "protein", label: "Protein", unit: "g" },
  { key: "fibre", label: "Fibre", unit: "g" }
];

let elements = {};
let demoCycleIndex = 0;
let currentImageDataUrl = "";
let currentImageFileName = "";

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  setupNavigation();
  setupImageUpload();
  setupFormActions();
  setupComparison();
  renderDemoShortcutButtons();
  restoreLatestAnalysis();
});

function cacheElements() {
  elements = {
    mobileMenuButton: document.getElementById("mobileMenuButton"),
    navLinks: document.getElementById("navLinks"),
    productForm: document.getElementById("productForm"),
    formMessages: document.getElementById("formMessages"),
    labelImageInput: document.getElementById("labelImageInput"),
    selectedFileName: document.getElementById("selectedFileName"),
    removeImageButton: document.getElementById("removeImageButton"),
    imagePreviewWrap: document.getElementById("imagePreviewWrap"),
    labelImagePreview: document.getElementById("labelImagePreview"),
    clearFormButton: document.getElementById("clearFormButton"),
    loadDemoButton: document.getElementById("loadDemoButton"),
    demoProductButtons: document.getElementById("demoProductButtons"),
    resultsSection: document.getElementById("resultsSection"),
    restoreNotice: document.getElementById("restoreNotice"),
    resultProductName: document.getElementById("resultProductName"),
    resultBrand: document.getElementById("resultBrand"),
    resultServingSize: document.getElementById("resultServingSize"),
    resultServings: document.getElementById("resultServings"),
    scoreValue: document.getElementById("scoreValue"),
    scoreMeterBar: document.getElementById("scoreMeterBar"),
    scoreCategory: document.getElementById("scoreCategory"),
    scoreReasons: document.getElementById("scoreReasons"),
    perServingCards: document.getElementById("perServingCards"),
    fullPacketRows: document.getElementById("fullPacketRows"),
    sugarExample: document.getElementById("sugarExample"),
    observationList: document.getElementById("observationList"),
    ingredientResults: document.getElementById("ingredientResults"),
    allergenResults: document.getElementById("allergenResults"),
    compareA: document.getElementById("compareA"),
    compareB: document.getElementById("compareB"),
    compareButton: document.getElementById("compareButton"),
    comparisonMessages: document.getElementById("comparisonMessages"),
    comparisonProductA: document.getElementById("comparisonProductA"),
    comparisonProductB: document.getElementById("comparisonProductB"),
    comparisonTableBody: document.getElementById("comparisonTableBody"),
    comparisonHighlights: document.getElementById("comparisonHighlights")
  };
}

function setupNavigation() {
  elements.mobileMenuButton.addEventListener("click", () => {
    const isOpen = elements.navLinks.classList.toggle("is-open");
    elements.mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
    elements.mobileMenuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    document.body.classList.toggle("menu-open", isOpen);
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);
      if (!target) {
        return;
      }

      event.preventDefault();
      closeMobileMenu();
      scrollToElement(target);
    });
  });

  document.querySelectorAll(".js-try-demo").forEach((button) => {
    button.addEventListener("click", () => {
      loadDemoProductByIndex(0, true);
    });
  });
}

function closeMobileMenu() {
  elements.navLinks.classList.remove("is-open");
  elements.mobileMenuButton.setAttribute("aria-expanded", "false");
  elements.mobileMenuButton.setAttribute("aria-label", "Open navigation menu");
  document.body.classList.remove("menu-open");
}

function scrollToElement(target) {
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setupImageUpload() {
  elements.labelImageInput.addEventListener("change", handleImageSelection);
  elements.removeImageButton.addEventListener("click", removeSelectedImage);
}

function handleImageSelection(event) {
  const file = event.target.files && event.target.files[0];
  clearMessage(elements.formMessages);

  if (!file) {
    removeSelectedImage();
    return;
  }

  const allowedTypes = ["image/jpeg", "image/png"];
  if (!allowedTypes.includes(file.type)) {
    removeSelectedImage();
    showMessage(elements.formMessages, ["Please upload a JPG, JPEG or PNG image only."], "error");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    currentImageDataUrl = String(reader.result);
    currentImageFileName = file.name;
    elements.labelImagePreview.src = currentImageDataUrl;
    elements.imagePreviewWrap.hidden = false;
    elements.selectedFileName.textContent = file.name;
    elements.removeImageButton.hidden = false;
  };
  reader.readAsDataURL(file);
}

function removeSelectedImage() {
  currentImageDataUrl = "";
  currentImageFileName = "";
  elements.labelImageInput.value = "";
  elements.labelImagePreview.removeAttribute("src");
  elements.imagePreviewWrap.hidden = true;
  elements.selectedFileName.textContent = "No image selected";
  elements.removeImageButton.hidden = true;
}

function setupFormActions() {
  elements.productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    analyzeCurrentForm({ shouldScroll: true, shouldSave: true });
  });

  elements.clearFormButton.addEventListener("click", clearForm);

  elements.loadDemoButton.addEventListener("click", () => {
    loadNextDemoProduct();
  });
}

function renderDemoShortcutButtons() {
  elements.demoProductButtons.innerHTML = "";

  demoProducts.forEach((product, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "demo-chip";
    button.textContent = product.productName;
    button.addEventListener("click", () => loadDemoProductByIndex(index, true));
    elements.demoProductButtons.appendChild(button);
  });
}

function loadNextDemoProduct() {
  loadDemoProductByIndex(demoCycleIndex, true);
  demoCycleIndex = (demoCycleIndex + 1) % demoProducts.length;
}

function loadDemoProductByIndex(index, shouldAnalyze) {
  const product = demoProducts[index];
  fillFormWithProduct(product);
  removeSelectedImage();
  clearMessage(elements.formMessages);
  showMessage(elements.formMessages, [`Loaded demo product: ${product.productName}.`], "success");
  closeMobileMenu();

  if (shouldAnalyze) {
    analyzeCurrentForm({ shouldScroll: true, shouldSave: true });
  } else {
    scrollToElement(document.getElementById("analyze"));
  }
}

function fillFormWithProduct(product) {
  setInputValue("productName", product.productName);
  setInputValue("brandName", product.brandName);
  setInputValue("servingSize", product.servingSize);
  setInputValue("servingsPerPacket", product.servingsPerPacket);
  setInputValue("calories", product.calories);
  setInputValue("sugar", product.sugar);
  setInputValue("sodium", product.sodium);
  setInputValue("saturatedFat", product.saturatedFat);
  setInputValue("protein", product.protein);
  setInputValue("fibre", product.fibre);
  setInputValue("ingredientList", product.ingredients);
}

function setInputValue(id, value) {
  const field = document.getElementById(id);
  if (field) {
    field.value = value;
  }
}

function analyzeCurrentForm(options = {}) {
  const { shouldScroll = false, shouldSave = false, isRestore = false } = options;
  const productData = readFormData();
  const validationErrors = validateProductData(productData);

  if (validationErrors.length > 0) {
    showMessage(elements.formMessages, validationErrors, "error");
    elements.resultsSection.hidden = true;
    return null;
  }

  const analysis = analyzeProduct(productData);
  renderAnalysis(productData, analysis, { isRestore });
  clearMessage(elements.formMessages);

  if (shouldSave) {
    saveLatestAnalysis(productData, analysis);
  }

  if (shouldScroll) {
    scrollToElement(elements.resultsSection);
  }

  return analysis;
}

function readFormData() {
  return {
    productName: getTextValue("productName"),
    brandName: getTextValue("brandName"),
    servingSize: getNumberValue("servingSize"),
    servingsPerPacket: getNumberValue("servingsPerPacket"),
    calories: getNumberValue("calories"),
    sugar: getNumberValue("sugar"),
    sodium: getNumberValue("sodium"),
    saturatedFat: getNumberValue("saturatedFat"),
    protein: getNumberValue("protein"),
    fibre: getNumberValue("fibre"),
    ingredients: getTextValue("ingredientList"),
    preferences: {
      avoidMilk: document.getElementById("avoidMilk").checked,
      avoidPeanuts: document.getElementById("avoidPeanuts").checked,
      avoidTreeNuts: document.getElementById("avoidTreeNuts").checked,
      avoidSoy: document.getElementById("avoidSoy").checked,
      avoidGluten: document.getElementById("avoidGluten").checked,
      vegetarianPreference: document.getElementById("vegetarianPreference").checked,
      veganPreference: document.getElementById("veganPreference").checked
    }
  };
}

function getTextValue(id) {
  return document.getElementById(id).value.trim();
}

function getNumberValue(id) {
  const value = Number(document.getElementById(id).value);
  return Number.isFinite(value) ? value : NaN;
}

function validateProductData(productData) {
  const errors = [];

  if (!productData.productName) {
    errors.push("Enter the product name.");
  }

  if (!productData.brandName) {
    errors.push("Enter the brand name.");
  }

  if (!isPositiveNumber(productData.servingSize)) {
    errors.push("Serving size must be greater than 0 grams.");
  }

  if (!isPositiveNumber(productData.servingsPerPacket)) {
    errors.push("Number of servings in the packet must be greater than 0.");
  }

  const nonNegativeFields = [
    ["calories", "Calories per serving"],
    ["sugar", "Sugar per serving"],
    ["sodium", "Sodium per serving"],
    ["saturatedFat", "Saturated fat per serving"],
    ["protein", "Protein per serving"],
    ["fibre", "Fibre per serving"]
  ];

  nonNegativeFields.forEach(([key, label]) => {
    if (!isNonNegativeNumber(productData[key])) {
      errors.push(`${label} must be 0 or higher.`);
    }
  });

  if (!productData.ingredients) {
    errors.push("Paste the ingredient list so ingredients and allergens can be checked.");
  }

  return errors;
}

function isPositiveNumber(value) {
  return Number.isFinite(value) && value > 0;
}

function isNonNegativeNumber(value) {
  return Number.isFinite(value) && value >= 0;
}

function analyzeProduct(productData) {
  const totals = calculateFullPacketTotals(productData);
  const observations = generateNutritionObservations(productData);
  const score = calculateOverviewScore(productData);
  const ingredientMatches = detectIngredients(productData.ingredients);
  const allergenAnalysis = detectAllergens(productData.ingredients, productData.preferences);

  return {
    totals,
    observations,
    score,
    ingredientMatches,
    allergenAnalysis
  };
}

function calculateFullPacketTotals(productData) {
  const totals = {};
  nutritionMetrics.forEach((metric) => {
    totals[metric.key] = productData[metric.key] * productData.servingsPerPacket;
  });
  return totals;
}

function generateNutritionObservations(productData) {
  const observations = [];

  if (productData.sugar > 12) {
    observations.push({ level: "high", text: "Higher sugar per serving. Review the full packet values." });
  } else if (productData.sugar >= 6) {
    observations.push({ level: "moderate", text: "Moderate sugar per serving. Full-packet sugar can add up with multiple servings." });
  } else {
    observations.push({ level: "lower", text: "Lower sugar per serving in this prototype rule set." });
  }

  if (productData.sodium > 400) {
    observations.push({ level: "high", text: "Higher sodium per serving. Review serving count before consuming the full packet." });
  } else if (productData.sodium >= 200) {
    observations.push({ level: "moderate", text: "Moderate sodium per serving." });
  } else {
    observations.push({ level: "lower", text: "Lower sodium per serving in this prototype rule set." });
  }

  if (productData.saturatedFat > 5) {
    observations.push({ level: "high", text: "Higher saturated fat per serving based on the prototype threshold." });
  } else {
    observations.push({ level: "lower", text: "Lower saturated fat per serving based on the prototype threshold." });
  }

  if (productData.protein >= 10) {
    observations.push({ level: "good", text: "Good protein amount per serving." });
  } else {
    observations.push({ level: "moderate", text: "Lower protein amount per serving." });
  }

  if (productData.fibre >= 5) {
    observations.push({ level: "good", text: "Good fibre amount per serving." });
  } else {
    observations.push({ level: "moderate", text: "Low fibre amount per serving." });
  }

  if (productData.servingsPerPacket > 1) {
    observations.push({ level: "moderate", text: "Review the full packet values because this packet contains multiple servings." });
  }

  return observations;
}

function calculateOverviewScore(productData) {
  let score = 100;
  const reasons = [];

  if (productData.sugar > 12) {
    score -= 20;
    reasons.push("High sugar: minus 20");
  } else if (productData.sugar >= 6) {
    score -= 10;
    reasons.push("Moderate sugar: minus 10");
  } else {
    reasons.push("Lower sugar: no deduction");
  }

  if (productData.sodium > 400) {
    score -= 20;
    reasons.push("High sodium: minus 20");
  } else if (productData.sodium >= 200) {
    score -= 10;
    reasons.push("Moderate sodium: minus 10");
  } else {
    reasons.push("Lower sodium: no deduction");
  }

  if (productData.saturatedFat > 5) {
    score -= 15;
    reasons.push("High saturated fat: minus 15");
  } else {
    reasons.push("Saturated fat at or below prototype high threshold: no deduction");
  }

  if (productData.protein >= 10) {
    score += 5;
    reasons.push("Good protein: plus 5");
  } else {
    reasons.push("Protein below good-protein threshold: no bonus");
  }

  if (productData.fibre >= 5) {
    score += 5;
    reasons.push("Good fibre: plus 5");
  } else {
    reasons.push("Fibre below good-fibre threshold: no bonus");
  }

  const finalScore = clamp(Math.round(score), 0, 100);
  let category = "Better Indicators";
  if (finalScore < 60) {
    category = "Review Carefully";
  } else if (finalScore < 80) {
    category = "Balanced Indicators";
  }

  return {
    value: finalScore,
    category,
    reasons
  };
}

function detectIngredients(ingredientText) {
  const matches = [];

  ingredientDictionary.forEach((ingredient) => {
    if (ingredient.aliases.some((alias) => containsKeyword(ingredientText, alias))) {
      matches.push(ingredient);
    }
  });

  return matches;
}

function detectAllergens(ingredientText, preferences) {
  const detected = allergenRules
    .filter((rule) => rule.aliases.some((alias) => containsKeyword(ingredientText, alias)))
    .map((rule) => {
      const conflicts = [];

      if (preferences[rule.preferenceKey]) {
        conflicts.push(`${rule.label} were detected, which conflicts with your selected "${rule.preferenceLabel}" preference.`);
      }

      if (preferences.veganPreference && rule.id === "milk") {
        conflicts.push("Milk-related ingredients were detected, which may not fit your vegan preference.");
      }

      return {
        ...rule,
        conflicts
      };
    });

  return {
    detected,
    hasConflicts: detected.some((item) => item.conflicts.length > 0)
  };
}

function containsKeyword(sourceText, keyword) {
  const normalizedSource = normalizeText(sourceText);
  const normalizedKeyword = normalizeText(keyword);
  const escaped = normalizedKeyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
  const pattern = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i");
  return pattern.test(normalizedSource);
}

function normalizeText(value) {
  return String(value).toLowerCase().replace(/[-_/]+/g, " ").replace(/\s+/g, " ").trim();
}

function renderAnalysis(productData, analysis, options = {}) {
  elements.resultsSection.hidden = false;
  elements.restoreNotice.hidden = !options.isRestore;

  elements.resultProductName.textContent = productData.productName;
  elements.resultBrand.textContent = productData.brandName;
  elements.resultServingSize.textContent = `${formatNumber(productData.servingSize)}g`;
  elements.resultServings.textContent = formatNumber(productData.servingsPerPacket);

  renderPerServingCards(productData);
  renderFullPacketTable(productData, analysis.totals);
  renderObservations(analysis.observations);
  renderScore(analysis.score);
  renderIngredientMatches(analysis.ingredientMatches);
  renderAllergenResults(analysis.allergenAnalysis);
}

function renderPerServingCards(productData) {
  elements.perServingCards.innerHTML = "";

  nutritionMetrics.forEach((metric) => {
    const card = document.createElement("div");
    card.className = "nutrition-tile";

    const label = document.createElement("span");
    label.textContent = metric.label;

    const value = document.createElement("strong");
    value.textContent = `${formatNumber(productData[metric.key])}${metric.unit}`;

    const helper = document.createElement("small");
    helper.textContent = "Per serving";

    card.append(label, value, helper);
    elements.perServingCards.appendChild(card);
  });
}

function renderFullPacketTable(productData, totals) {
  elements.fullPacketRows.innerHTML = "";

  nutritionMetrics.forEach((metric) => {
    const row = document.createElement("tr");
    row.append(
      createTableCell(metric.label),
      createTableCell(`${formatNumber(productData[metric.key])}${metric.unit}`),
      createTableCell(formatNumber(productData.servingsPerPacket)),
      createTableCell(`${formatNumber(totals[metric.key])}${metric.unit}`)
    );
    elements.fullPacketRows.appendChild(row);
  });

  elements.sugarExample.textContent = `Example: Sugar per serving: ${formatNumber(productData.sugar)}g. Servings in packet: ${formatNumber(productData.servingsPerPacket)}. Total packet sugar: ${formatNumber(totals.sugar)}g.`;
}

function createTableCell(text) {
  const cell = document.createElement("td");
  cell.textContent = text;
  return cell;
}

function renderObservations(observations) {
  elements.observationList.innerHTML = "";

  observations.forEach((observation) => {
    const item = document.createElement("li");
    const tag = document.createElement("span");
    tag.className = `tag ${observation.level}`;
    tag.textContent = labelFromLevel(observation.level);
    item.appendChild(tag);
    item.append(document.createTextNode(observation.text));
    elements.observationList.appendChild(item);
  });
}

function renderScore(score) {
  elements.scoreValue.textContent = score.value;
  elements.scoreMeterBar.style.width = `${score.value}%`;
  elements.scoreCategory.textContent = score.category;
  elements.scoreReasons.innerHTML = "";

  score.reasons.forEach((reason) => {
    const item = document.createElement("li");
    item.textContent = reason;
    elements.scoreReasons.appendChild(item);
  });
}

function renderIngredientMatches(matches) {
  elements.ingredientResults.innerHTML = "";

  if (matches.length === 0) {
    elements.ingredientResults.appendChild(createEmptyState("No ingredients from the current prototype dictionary were detected."));
    return;
  }

  matches.forEach((ingredient) => {
    const card = document.createElement("article");
    card.className = "ingredient-card";

    const title = document.createElement("h4");
    title.textContent = ingredient.name;

    const details = document.createElement("dl");
    addDefinition(details, "Simple explanation", ingredient.explanation);
    addDefinition(details, "Why manufacturers use it", ingredient.usedFor);
    addDefinition(details, "Neutral note", ingredient.note);

    card.append(title, details);
    elements.ingredientResults.appendChild(card);
  });
}

function addDefinition(list, termText, definitionText) {
  const term = document.createElement("dt");
  term.textContent = termText;
  const definition = document.createElement("dd");
  definition.textContent = definitionText;
  list.append(term, definition);
}

function renderAllergenResults(allergenAnalysis) {
  elements.allergenResults.innerHTML = "";

  if (allergenAnalysis.detected.length === 0) {
    elements.allergenResults.appendChild(createEmptyState("No possible allergen keywords from the current prototype list were detected."));
    return;
  }

  allergenAnalysis.detected.forEach((allergen) => {
    const card = document.createElement("article");
    card.className = allergen.conflicts.length > 0 ? "allergen-card conflict" : "allergen-card";

    const title = document.createElement("h4");
    title.textContent = allergen.label;

    const description = document.createElement("p");
    description.textContent = "Possible allergen detected. Always confirm using the original packaging.";

    card.append(title, description);

    allergen.conflicts.forEach((conflict) => {
      const conflictText = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = "Preference conflict: ";
      conflictText.append(strong, document.createTextNode(conflict));
      card.appendChild(conflictText);
    });

    elements.allergenResults.appendChild(card);
  });
}

function createEmptyState(message) {
  const emptyState = document.createElement("p");
  emptyState.className = "empty-state";
  emptyState.textContent = message;
  return emptyState;
}

function labelFromLevel(level) {
  const labels = {
    high: "Higher",
    moderate: "Moderate",
    lower: "Lower",
    good: "Good"
  };

  return labels[level] || "Note";
}

function clearForm() {
  elements.productForm.reset();
  removeSelectedImage();
  clearMessage(elements.formMessages);
  elements.resultsSection.hidden = true;
  elements.restoreNotice.hidden = true;
  currentImageDataUrl = "";
  currentImageFileName = "";

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    // localStorage may be unavailable in some strict browser modes.
  }

  showMessage(elements.formMessages, ["Form cleared. Latest saved analysis removed from this browser."], "success");
  scrollToElement(document.getElementById("analyze"));
}

function setupComparison() {
  populateComparisonSelect(elements.compareA);
  populateComparisonSelect(elements.compareB);
  elements.compareA.value = demoProducts[0].id;
  elements.compareB.value = demoProducts[1].id;

  elements.compareButton.addEventListener("click", renderComparison);
  elements.compareA.addEventListener("change", renderComparison);
  elements.compareB.addEventListener("change", renderComparison);

  renderComparison();
}

function populateComparisonSelect(select) {
  select.innerHTML = "";

  demoProducts.forEach((product) => {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = product.productName;
    select.appendChild(option);
  });
}

function renderComparison() {
  const productA = demoProducts.find((product) => product.id === elements.compareA.value);
  const productB = demoProducts.find((product) => product.id === elements.compareB.value);

  if (!productA || !productB) {
    showMessage(elements.comparisonMessages, ["Select two demo products to compare."], "error");
    return;
  }

  clearMessage(elements.comparisonMessages);

  if (productA.id === productB.id) {
    showMessage(elements.comparisonMessages, ["You selected the same product twice. Choose two different demo products for a clearer comparison."], "error");
  }

  elements.comparisonProductA.textContent = productA.productName;
  elements.comparisonProductB.textContent = productB.productName;
  renderComparisonHighlights(productA, productB);
  renderComparisonTable(productA, productB);
}

function renderComparisonHighlights(productA, productB) {
  const highlights = [
    buildHighlight("Lower sugar", compareLower(productA, productB, "sugar"), "per serving"),
    buildHighlight("Lower sodium", compareLower(productA, productB, "sodium"), "per serving"),
    buildHighlight("Higher protein", compareHigher(productA, productB, "protein"), "per serving"),
    buildHighlight("Higher fibre", compareHigher(productA, productB, "fibre"), "per serving")
  ];

  elements.comparisonHighlights.innerHTML = "";
  highlights.forEach((highlight) => {
    const card = document.createElement("article");
    card.className = "highlight-card";

    const label = document.createElement("span");
    label.textContent = highlight.label;

    const winner = document.createElement("strong");
    winner.textContent = highlight.winner;

    const context = document.createElement("small");
    context.textContent = highlight.context;

    card.append(label, winner, context);
    elements.comparisonHighlights.appendChild(card);
  });
}

function buildHighlight(label, winner, context) {
  return {
    label,
    winner,
    context
  };
}

function compareLower(productA, productB, key) {
  if (productA[key] === productB[key]) {
    return "Both are equal";
  }

  return productA[key] < productB[key] ? productA.productName : productB.productName;
}

function compareHigher(productA, productB, key) {
  if (productA[key] === productB[key]) {
    return "Both are equal";
  }

  return productA[key] > productB[key] ? productA.productName : productB.productName;
}

function renderComparisonTable(productA, productB) {
  const metrics = [
    { label: "Calories", unit: "kcal", getValue: (product) => product.calories },
    { label: "Sugar", unit: "g", getValue: (product) => product.sugar, compare: "lower" },
    { label: "Sodium", unit: "mg", getValue: (product) => product.sodium, compare: "lower" },
    { label: "Saturated fat", unit: "g", getValue: (product) => product.saturatedFat },
    { label: "Protein", unit: "g", getValue: (product) => product.protein, compare: "higher" },
    { label: "Fibre", unit: "g", getValue: (product) => product.fibre, compare: "higher" },
    { label: "Servings per packet", unit: "", getValue: (product) => product.servingsPerPacket },
    { label: "Total packet sugar", unit: "g", getValue: (product) => product.sugar * product.servingsPerPacket, compare: "lower" },
    { label: "Total packet sodium", unit: "mg", getValue: (product) => product.sodium * product.servingsPerPacket, compare: "lower" }
  ];

  elements.comparisonTableBody.innerHTML = "";

  metrics.forEach((metric) => {
    const valueA = metric.getValue(productA);
    const valueB = metric.getValue(productB);
    const row = document.createElement("tr");
    const labelCell = document.createElement("th");
    labelCell.scope = "row";
    labelCell.textContent = metric.label;

    const cellA = createTableCell(`${formatNumber(valueA)}${metric.unit}`);
    const cellB = createTableCell(`${formatNumber(valueB)}${metric.unit}`);

    if (metric.compare === "lower" && valueA !== valueB) {
      (valueA < valueB ? cellA : cellB).classList.add("better-cell");
    }

    if (metric.compare === "higher" && valueA !== valueB) {
      (valueA > valueB ? cellA : cellB).classList.add("better-cell");
    }

    row.append(labelCell, cellA, cellB);
    elements.comparisonTableBody.appendChild(row);
  });
}

function showMessage(container, messages, type) {
  const compactClass = container.classList.contains("compact") ? " compact" : "";
  container.className = `form-messages${compactClass} show ${type === "success" ? "success" : ""}`.trim();

  if (messages.length === 1) {
    container.textContent = messages[0];
    return;
  }

  const list = document.createElement("ul");
  messages.forEach((message) => {
    const item = document.createElement("li");
    item.textContent = message;
    list.appendChild(item);
  });

  container.innerHTML = "";
  container.appendChild(list);
}

function clearMessage(container) {
  container.className = container.classList.contains("compact") ? "form-messages compact" : "form-messages";
  container.innerHTML = "";
}

function saveLatestAnalysis(productData, analysis) {
  const payload = {
    productData,
    analysis,
    image: currentImageDataUrl && currentImageDataUrl.length < 1200000
      ? { dataUrl: currentImageDataUrl, fileName: currentImageFileName }
      : null,
    savedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (error) {
    showMessage(elements.formMessages, ["Analysis completed, but this browser could not save it locally."], "error");
  }
}

function restoreLatestAnalysis() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return;
    }

    const parsed = JSON.parse(saved);
    if (!parsed || !parsed.productData) {
      return;
    }

    fillFormFromSavedData(parsed.productData);

    if (parsed.image && parsed.image.dataUrl) {
      currentImageDataUrl = parsed.image.dataUrl;
      currentImageFileName = parsed.image.fileName || "Saved image";
      elements.labelImagePreview.src = currentImageDataUrl;
      elements.imagePreviewWrap.hidden = false;
      elements.selectedFileName.textContent = currentImageFileName;
      elements.removeImageButton.hidden = false;
    }

    analyzeCurrentForm({ shouldScroll: false, shouldSave: false, isRestore: true });
  } catch (error) {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (storageError) {
      // Ignore cleanup failure.
    }
  }
}

function fillFormFromSavedData(productData) {
  fillFormWithProduct(productData);

  if (productData.preferences) {
    document.getElementById("avoidMilk").checked = Boolean(productData.preferences.avoidMilk);
    document.getElementById("avoidPeanuts").checked = Boolean(productData.preferences.avoidPeanuts);
    document.getElementById("avoidTreeNuts").checked = Boolean(productData.preferences.avoidTreeNuts);
    document.getElementById("avoidSoy").checked = Boolean(productData.preferences.avoidSoy);
    document.getElementById("avoidGluten").checked = Boolean(productData.preferences.avoidGluten);
    document.getElementById("vegetarianPreference").checked = Boolean(productData.preferences.vegetarianPreference);
    document.getElementById("veganPreference").checked = Boolean(productData.preferences.veganPreference);
  }
}

function formatNumber(value) {
  const rounded = Math.round(Number(value) * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
