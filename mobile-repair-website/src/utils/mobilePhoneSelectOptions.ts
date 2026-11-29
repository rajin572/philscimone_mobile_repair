// ─────────────────────────────────────────────────────────────────────────────
// 1. Types & Data (Only 6 Brands, Models 2020–2025)
// ─────────────────────────────────────────────────────────────────────────────
export type BrandName =
  | "Apple"
  | "Samsung"
  | "Google"
  | "OnePlus"
  | "Huawei"
  | "Xiaomi";

export const productLinesByBrand: Record<
  BrandName,
  { value: string; label: string }[]
> = {
  Apple: [{ value: "iPhone", label: "iPhone" }],
  Samsung: [
    { value: "Galaxy S", label: "Galaxy S" },
    { value: "Galaxy Z", label: "Galaxy Z" },
  ],
  Google: [{ value: "Pixel", label: "Pixel" }],
  OnePlus: [
    { value: "OnePlus Flagship", label: "OnePlus Flagship" },
    { value: "OnePlus Nord", label: "OnePlus Nord" },
  ],
  Huawei: [
    { value: "Mate Series", label: "Mate Series" },
    { value: "P Series", label: "P Series" },
  ],
  Xiaomi: [
    { value: "Xiaomi Flagship", label: "Xiaomi Flagship" },
    { value: "Redmi Note", label: "Redmi Note" },
    { value: "Poco", label: "Poco" },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. Models (2020–2025 Only)
// ─────────────────────────────────────────────────────────────────────────────
export const modelsByProductLine = {
  // Apple (iPhone)
  iPhone: [
    // 2020
    { value: "iPhone 12", label: "iPhone 12" },
    { value: "iPhone 12 Mini", label: "iPhone 12 Mini" },
    { value: "iPhone 12 Pro", label: "iPhone 12 Pro" },
    { value: "iPhone 12 Pro Max", label: "iPhone 12 Pro Max" },
    { value: "iPhone SE (3rd Gen)", label: "iPhone SE (3rd Gen)" },
    // 2021
    { value: "iPhone 13", label: "iPhone 13" },
    { value: "iPhone 13 Mini", label: "iPhone 13 Mini" },
    { value: "iPhone 13 Pro", label: "iPhone 13 Pro" },
    { value: "iPhone 13 Pro Max", label: "iPhone 13 Pro Max" },
    // 2022
    { value: "iPhone 14", label: "iPhone 14" },
    { value: "iPhone 14 Plus", label: "iPhone 14 Plus" },
    { value: "iPhone 14 Pro", label: "iPhone 14 Pro" },
    { value: "iPhone 14 Pro Max", label: "iPhone 14 Pro Max" },
    // 2023
    { value: "iPhone 15", label: "iPhone 15" },
    { value: "iPhone 15 Plus", label: "iPhone 15 Plus" },
    { value: "iPhone 15 Pro", label: "iPhone 15 Pro" },
    { value: "iPhone 15 Pro Max", label: "iPhone 15 Pro Max" },
    // 2024
    { value: "iPhone 16", label: "iPhone 16" },
    { value: "iPhone 16 Plus", label: "iPhone 16 Plus" },
    { value: "iPhone 16 Pro", label: "iPhone 16 Pro" },
    { value: "iPhone 16 Pro Max", label: "iPhone 16 Pro Max" },
    { value: "iPhone 16e", label: "iPhone 16e" },
    // 2025
    { value: "iPhone 17", label: "iPhone 17" },
    { value: "iPhone 17 Air", label: "iPhone 17 Air" },
    { value: "iPhone 17 Pro", label: "iPhone 17 Pro" },
    { value: "iPhone 17 Pro Max", label: "iPhone 17 Pro Max" },
  ],

  // Samsung
  "Galaxy S": [
    // 2020
    { value: "Galaxy S20", label: "Galaxy S20" },
    { value: "Galaxy S20+", label: "Galaxy S20+" },
    { value: "Galaxy S20 Ultra", label: "Galaxy S20 Ultra" },
    { value: "Galaxy S20 FE", label: "Galaxy S20 FE" },
    // 2021
    { value: "Galaxy S21", label: "Galaxy S21" },
    { value: "Galaxy S21+", label: "Galaxy S21+" },
    { value: "Galaxy S21 Ultra", label: "Galaxy S21 Ultra" },
    { value: "Galaxy S21 FE", label: "Galaxy S21 FE" },
    // 2022
    { value: "Galaxy S22", label: "Galaxy S22" },
    { value: "Galaxy S22+", label: "Galaxy S22+" },
    { value: "Galaxy S22 Ultra", label: "Galaxy S22 Ultra" },
    // 2023
    { value: "Galaxy S23", label: "Galaxy S23" },
    { value: "Galaxy S23+", label: "Galaxy S23+" },
    { value: "Galaxy S23 Ultra", label: "Galaxy S23 Ultra" },
    { value: "Galaxy S23 FE", label: "Galaxy S23 FE" },
    // 2024
    { value: "Galaxy S24", label: "Galaxy S24" },
    { value: "Galaxy S24+", label: "Galaxy S24+" },
    { value: "Galaxy S24 Ultra", label: "Galaxy S24 Ultra" },
    { value: "Galaxy S24 FE", label: "Galaxy S24 FE" },
    // 2025
    { value: "Galaxy S25", label: "Galaxy S25" },
    { value: "Galaxy S25+", label: "Galaxy S25+" },
    { value: "Galaxy S25 Ultra", label: "Galaxy S25 Ultra" },
    { value: "Galaxy S25 Edge", label: "Galaxy S25 Edge" },
    { value: "Galaxy S25 FE", label: "Galaxy S25 FE" },
  ],
  "Galaxy Z": [
    // 2020
    { value: "Galaxy Z Fold2", label: "Galaxy Z Fold2" },
    { value: "Galaxy Z Flip", label: "Galaxy Z Flip" },
    // 2021
    { value: "Galaxy Z Fold3", label: "Galaxy Z Fold3" },
    { value: "Galaxy Z Flip3", label: "Galaxy Z Flip3" },
    // 2022
    { value: "Galaxy Z Fold4", label: "Galaxy Z Fold4" },
    { value: "Galaxy Z Flip4", label: "Galaxy Z Flip4" },
    // 2023
    { value: "Galaxy Z Fold5", label: "Galaxy Z Fold5" },
    { value: "Galaxy Z Flip5", label: "Galaxy Z Flip5" },
    // 2024
    { value: "Galaxy Z Fold6", label: "Galaxy Z Fold6" },
    { value: "Galaxy Z Flip6", label: "Galaxy Z Flip6" },
    // 2025
    { value: "Galaxy Z Fold7", label: "Galaxy Z Fold7" },
    { value: "Galaxy Z Flip7", label: "Galaxy Z Flip7" },
    { value: "Galaxy Z Flip7 FE", label: "Galaxy Z Flip7 FE" },
  ],

  // Google
  Pixel: [
    // 2020
    { value: "Pixel 4a", label: "Pixel 4a" },
    { value: "Pixel 4a 5G", label: "Pixel 4a 5G" },
    { value: "Pixel 5", label: "Pixel 5" },
    // 2021
    { value: "Pixel 6", label: "Pixel 6" },
    { value: "Pixel 6 Pro", label: "Pixel 6 Pro" },
    { value: "Pixel 6a", label: "Pixel 6a" },
    // 2022
    { value: "Pixel 7", label: "Pixel 7" },
    { value: "Pixel 7 Pro", label: "Pixel 7 Pro" },
    { value: "Pixel 7a", label: "Pixel 7a" },
    // 2023
    { value: "Pixel 8", label: "Pixel 8" },
    { value: "Pixel 8 Pro", label: "Pixel 8 Pro" },
    { value: "Pixel 8a", label: "Pixel 8a" },
    { value: "Pixel Fold", label: "Pixel Fold" },
    // 2024
    { value: "Pixel 9", label: "Pixel 9" },
    { value: "Pixel 9 Pro", label: "Pixel 9 Pro" },
    { value: "Pixel 9 Pro XL", label: "Pixel 9 Pro XL" },
    { value: "Pixel 9 Pro Fold", label: "Pixel 9 Pro Fold" },
    { value: "Pixel 9a", label: "Pixel 9a" },
    // 2025
    { value: "Pixel 10", label: "Pixel 10" },
    { value: "Pixel 10 Pro", label: "Pixel 10 Pro" },
    { value: "Pixel 10 Pro XL", label: "Pixel 10 Pro XL" },
    { value: "Pixel 10 Pro Fold", label: "Pixel 10 Pro Fold" },
    { value: "Pixel 10a", label: "Pixel 10a" },
  ],

  // OnePlus
  "OnePlus Flagship": [
    // 2020
    { value: "OnePlus 8", label: "OnePlus 8" },
    { value: "OnePlus 8 Pro", label: "OnePlus 8 Pro" },
    // 2021
    { value: "OnePlus 9", label: "OnePlus 9" },
    { value: "OnePlus 9 Pro", label: "OnePlus 9 Pro" },
    // 2022
    { value: "OnePlus 10 Pro", label: "OnePlus 10 Pro" },
    // 2023
    { value: "OnePlus 11", label: "OnePlus 11" },
    // 2024
    { value: "OnePlus 12", label: "OnePlus 12" },
    { value: "OnePlus 12R", label: "OnePlus 12R" },
    // 2025
    { value: "OnePlus 13", label: "OnePlus 13" },
    { value: "OnePlus 13R", label: "OnePlus 13R" },
    { value: "OnePlus 13T", label: "OnePlus 13T" },
    { value: "OnePlus 15", label: "OnePlus 15" },
  ],
  "OnePlus Nord": [
    // 2020
    { value: "OnePlus Nord", label: "OnePlus Nord" },
    { value: "OnePlus Nord N10 5G", label: "OnePlus Nord N10 5G" },
    { value: "OnePlus Nord N100", label: "OnePlus Nord N100" },
    // 2021
    { value: "OnePlus Nord 2", label: "OnePlus Nord 2" },
    { value: "OnePlus Nord CE", label: "OnePlus Nord CE" },
    // 2022
    { value: "OnePlus Nord 2T", label: "OnePlus Nord 2T" },
    { value: "OnePlus Nord CE 2", label: "OnePlus Nord CE 2" },
    { value: "OnePlus Nord CE 2 Lite", label: "OnePlus Nord CE 2 Lite" },
    // 2023
    { value: "OnePlus Nord 3", label: "OnePlus Nord 3" },
    { value: "OnePlus Nord CE 3", label: "OnePlus Nord CE 3" },
    { value: "OnePlus Nord CE 3 Lite", label: "OnePlus Nord CE 3 Lite" },
    // 2024
    { value: "OnePlus Nord 4", label: "OnePlus Nord 4" },
    { value: "OnePlus Nord CE 4", label: "OnePlus Nord CE 4" },
    { value: "OnePlus Nord CE 4 Lite", label: "OnePlus Nord CE 4 Lite" },
    // 2025
    { value: "OnePlus Nord 5", label: "OnePlus Nord 5" },
    { value: "OnePlus Nord CE 5", label: "OnePlus Nord CE 5" },
    { value: "OnePlus Nord 6", label: "OnePlus Nord 6" },
  ],

  // Huawei
  "Mate Series": [
    // 2020
    { value: "Mate 40", label: "Mate 40" },
    { value: "Mate 40 Pro", label: "Mate 40 Pro" },
    { value: "Mate 40 Pro+", label: "Mate 40 Pro+" },
    { value: "Mate X2", label: "Mate X2" },
    // 2021
    { value: "Mate 50", label: "Mate 50" },
    { value: "Mate 50 Pro", label: "Mate 50 Pro" },
    // 2022
    { value: "Mate 60", label: "Mate 60" },
    { value: "Mate 60 Pro", label: "Mate 60 Pro" },
    { value: "Mate X3", label: "Mate X3" },
    { value: "Mate X5", label: "Mate X5" },
    // 2023
    { value: "Mate 70", label: "Mate 70" },
    { value: "Mate 70 Pro", label: "Mate 70 Pro" },
    // 2024
    { value: "Mate 80", label: "Mate 80" },
    { value: "Mate 80 Pro", label: "Mate 80 Pro" },
    // 2025
    { value: "Mate XT", label: "Mate XT" },
    { value: "Mate XTs", label: "Mate XTs" },
  ],
  "P Series": [
    // 2020
    { value: "P40", label: "P40" },
    { value: "P40 Pro", label: "P40 Pro" },
    { value: "P40 Pro+", label: "P40 Pro+" },
    // 2021
    { value: "P50", label: "P50" },
    { value: "P50 Pro", label: "P50 Pro" },
    // 2022
    { value: "P60", label: "P60" },
    { value: "P60 Pro", label: "P60 Pro" },
    // 2023
    { value: "Pura 70", label: "Pura 70" },
    { value: "Pura 70 Pro", label: "Pura 70 Pro" },
    { value: "Pura 70 Ultra", label: "Pura 70 Ultra" },
    // 2024
    { value: "Pura 80", label: "Pura 80" },
    { value: "Pura 80 Pro", label: "Pura 80 Pro" },
    { value: "Pura 80 Ultra", label: "Pura 80 Ultra" },
    // 2025
    { value: "Pura 90", label: "Pura 90" },
    { value: "Pura 90 Pro", label: "Pura 90 Pro" },
    { value: "Pura 90 Ultra", label: "Pura 90 Ultra" },
  ],

  // Xiaomi
  "Xiaomi Flagship": [
    // 2020
    { value: "Mi 10", label: "Mi 10" },
    { value: "Mi 10 Pro", label: "Mi 10 Pro" },
    { value: "Mi 10 Ultra", label: "Mi 10 Ultra" },
    // 2021
    { value: "Mi 11", label: "Mi 11" },
    { value: "Mi 11 Ultra", label: "Mi 11 Ultra" },
    { value: "Mi 11T Pro", label: "Mi 11T Pro" },
    // 2022
    { value: "Xiaomi 12", label: "Xiaomi 12" },
    { value: "Xiaomi 12 Pro", label: "Xiaomi 12 Pro" },
    { value: "Xiaomi 12T Pro", label: "Xiaomi 12T Pro" },
    // 2023
    { value: "Xiaomi 13", label: "Xiaomi 13" },
    { value: "Xiaomi 13 Pro", label: "Xiaomi 13 Pro" },
    { value: "Xiaomi 13T Pro", label: "Xiaomi 13T Pro" },
    { value: "Xiaomi 14", label: "Xiaomi 14" },
    // 2024
    { value: "Xiaomi 14 Pro", label: "Xiaomi 14 Pro" },
    { value: "Xiaomi 14 Ultra", label: "Xiaomi 14 Ultra" },
    { value: "Xiaomi 14T Pro", label: "Xiaomi 14T Pro" },
    { value: "Xiaomi 15", label: "Xiaomi 15" },
    // 2025
    { value: "Xiaomi 15 Pro", label: "Xiaomi 15 Pro" },
    { value: "Xiaomi 15 Ultra", label: "Xiaomi 15 Ultra" },
    { value: "Xiaomi 17", label: "Xiaomi 17" },
  ],
  "Redmi Note": [
    // 2020
    { value: "Redmi Note 9", label: "Redmi Note 9" },
    { value: "Redmi Note 9 Pro", label: "Redmi Note 9 Pro" },
    { value: "Redmi Note 9S", label: "Redmi Note 9S" },
    // 2021
    { value: "Redmi Note 10", label: "Redmi Note 10" },
    { value: "Redmi Note 10 Pro", label: "Redmi Note 10 Pro" },
    { value: "Redmi Note 10S", label: "Redmi Note 10S" },
    // 2022
    { value: "Redmi Note 11", label: "Redmi Note 11" },
    { value: "Redmi Note 11 Pro", label: "Redmi Note 11 Pro" },
    { value: "Redmi Note 11S", label: "Redmi Note 11S" },
    // 2023
    { value: "Redmi Note 12", label: "Redmi Note 12" },
    { value: "Redmi Note 12 Pro", label: "Redmi Note 12 Pro" },
    { value: "Redmi Note 12S", label: "Redmi Note 12S" },
    // 2024
    { value: "Redmi Note 13", label: "Redmi Note 13" },
    { value: "Redmi Note 13 Pro", label: "Redmi Note 13 Pro" },
    { value: "Redmi Note 13 Pro+", label: "Redmi Note 13 Pro+" },
    // 2025
    { value: "Redmi Note 14", label: "Redmi Note 14" },
    { value: "Redmi Note 14 Pro", label: "Redmi Note 14 Pro" },
    { value: "Redmi Note 14 Pro+", label: "Redmi Note 14 Pro+" },
  ],
  Poco: [
    // 2020
    { value: "Poco X3", label: "Poco X3" },
    { value: "Poco F2 Pro", label: "Poco F2 Pro" },
    // 2021
    { value: "Poco F3", label: "Poco F3" },
    { value: "Poco X3 Pro", label: "Poco X3 Pro" },
    { value: "Poco M3", label: "Poco M3" },
    // 2022
    { value: "Poco F4", label: "Poco F4" },
    { value: "Poco F4 GT", label: "Poco F4 GT" },
    { value: "Poco X4 Pro", label: "Poco X4 Pro" },
    { value: "Poco M4 Pro", label: "Poco M4 Pro" },
    // 2023
    { value: "Poco F5", label: "Poco F5" },
    { value: "Poco F5 Pro", label: "Poco F5 Pro" },
    { value: "Poco X5 Pro", label: "Poco X5 Pro" },
    { value: "Poco M5", label: "Poco M5" },
    // 2024
    { value: "Poco F6", label: "Poco F6" },
    { value: "Poco F6 Pro", label: "Poco F6 Pro" },
    { value: "Poco X6 Pro", label: "Poco X6 Pro" },
    { value: "Poco M6 Pro", label: "Poco M6 Pro" },
    // 2025
    { value: "Poco F7", label: "Poco F7" },
    { value: "Poco X7", label: "Poco X7" },
    { value: "Poco X7 Pro", label: "Poco X7 Pro" },
    { value: "Poco M7", label: "Poco M7" },
    { value: "Poco M8 Pro", label: "Poco M8 Pro" },
    { value: "Poco M8", label: "Poco M8" },
    { value: "Poco F8 Pro", label: "Poco F8 Pro" },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. Variants (Storage/RAM from 2020–2025 Models)
// ─────────────────────────────────────────────────────────────────────────────
export const variantsByModel = {
  // Apple (iPhone)
  "iPhone 12": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "iPhone 12 Mini": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "iPhone 12 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "iPhone 12 Pro Max": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "iPhone SE (3rd Gen)": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "iPhone 13": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "iPhone 13 Mini": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "iPhone 13 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "iPhone 13 Pro Max": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "iPhone 14": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "iPhone 14 Plus": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "iPhone 14 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "iPhone 14 Pro Max": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "iPhone 15": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "iPhone 15 Plus": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "iPhone 15 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "iPhone 15 Pro Max": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "iPhone 16": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "iPhone 16 Plus": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "iPhone 16 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "iPhone 16 Pro Max": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "iPhone 16e": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "iPhone 17": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "iPhone 17 Air": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "iPhone 17 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "iPhone 17 Pro Max": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
    { value: "2TB", label: "2TB" },
  ],

  // Galaxy S
  "Galaxy S20": [{ value: "128GB", label: "128GB" }],
  "Galaxy S20+": [
    { value: "128GB", label: "128GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy S20 Ultra": [
    { value: "128GB", label: "128GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy S20 FE": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Galaxy S21": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Galaxy S21+": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Galaxy S21 Ultra": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy S21 FE": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Galaxy S22": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Galaxy S22+": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Galaxy S22 Ultra": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Galaxy S23": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Galaxy S23+": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy S23 Ultra": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Galaxy S23 FE": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Galaxy S24": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy S24+": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy S24 Ultra": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Galaxy S24 FE": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy S25": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Galaxy S25+": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy S25 Ultra": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Galaxy S25 Edge": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy S25 FE": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],

  // Galaxy Z
  "Galaxy Z Fold2": [{ value: "256GB", label: "256GB" }],
  "Galaxy Z Flip": [{ value: "256GB", label: "256GB" }],
  "Galaxy Z Fold3": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy Z Flip3": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Galaxy Z Fold4": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Galaxy Z Flip4": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy Z Fold5": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Galaxy Z Flip5": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy Z Fold6": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Galaxy Z Flip6": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy Z Fold7": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Galaxy Z Flip7": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Galaxy Z Flip7 FE": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],

  // Pixel
  "Pixel 4a": [{ value: "128GB", label: "128GB" }],
  "Pixel 4a 5G": [{ value: "128GB", label: "128GB" }],
  "Pixel 5": [{ value: "128GB", label: "128GB" }],
  "Pixel 6": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Pixel 6 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Pixel 6a": [{ value: "128GB", label: "128GB" }],
  "Pixel 7": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Pixel 7 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Pixel 7a": [{ value: "128GB", label: "128GB" }],
  "Pixel 8": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Pixel 8 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pixel 8a": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Pixel Fold": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Pixel 9": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Pixel 9 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pixel 9 Pro XL": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pixel 9 Pro Fold": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pixel 9a": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Pixel 10": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Pixel 10 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pixel 10 Pro XL": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pixel 10 Pro Fold": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pixel 10a": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],

  // OnePlus Flagship
  "OnePlus 8": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "OnePlus 8 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "OnePlus 9": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "OnePlus 9 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "OnePlus 10 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "OnePlus 11": [
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "16GB+512GB", label: "16GB + 512GB" },
  ],
  "OnePlus 12": [
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "16GB+512GB", label: "16GB + 512GB" },
  ],
  "OnePlus 12R": [
    { value: "8GB+128GB", label: "8GB + 128GB" },
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "16GB+512GB", label: "16GB + 512GB" },
  ],
  "OnePlus 13": [
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "16GB+512GB", label: "16GB + 512GB" },
    { value: "16GB+1TB", label: "16GB + 1TB" },
  ],
  "OnePlus 13R": [
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "16GB+512GB", label: "16GB + 512GB" },
  ],
  "OnePlus 13T": [
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "16GB+512GB", label: "16GB + 512GB" },
  ],
  "OnePlus 15": [
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "12GB+512GB", label: "12GB + 512GB" },
    { value: "16GB+256GB", label: "16GB + 256GB" },
    { value: "16GB+512GB", label: "16GB + 512GB" },
    { value: "16GB+1TB", label: "16GB + 1TB" },
  ],

  // OnePlus Nord
  "OnePlus Nord": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "OnePlus Nord N10 5G": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
  ],
  "OnePlus Nord N100": [{ value: "64GB", label: "64GB" }],
  "OnePlus Nord 2": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "OnePlus Nord CE": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
  ],
  "OnePlus Nord 2T": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "OnePlus Nord CE 2": [{ value: "128GB", label: "128GB" }],
  "OnePlus Nord CE 2 Lite": [{ value: "128GB", label: "128GB" }],
  "OnePlus Nord 3": [
    { value: "8GB+128GB", label: "8GB + 128GB" },
    { value: "16GB+256GB", label: "16GB + 256GB" },
  ],
  "OnePlus Nord CE 3": [
    { value: "8GB+128GB", label: "8GB + 128GB" },
    { value: "12GB+256GB", label: "12GB + 256GB" },
  ],
  "OnePlus Nord CE 3 Lite": [
    { value: "8GB+128GB", label: "8GB + 128GB" },
    { value: "8GB+256GB", label: "8GB + 256GB" },
  ],
  "OnePlus Nord 4": [
    { value: "8GB+256GB", label: "8GB + 256GB" },
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "16GB+512GB", label: "16GB + 512GB" },
  ],
  "OnePlus Nord CE 4": [
    { value: "8GB+128GB", label: "8GB + 128GB" },
    { value: "8GB+256GB", label: "8GB + 256GB" },
  ],
  "OnePlus Nord CE 4 Lite": [
    { value: "8GB+128GB", label: "8GB + 128GB" },
    { value: "8GB+256GB", label: "8GB + 256GB" },
  ],
  "OnePlus Nord 5": [
    { value: "8GB+256GB", label: "8GB + 256GB" },
    { value: "12GB+512GB", label: "12GB + 512GB" },
  ],
  "OnePlus Nord CE 5": [
    { value: "8GB+128GB", label: "8GB + 128GB" },
    { value: "8GB+256GB", label: "8GB + 256GB" },
  ],
  "OnePlus Nord 6": [
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "16GB+512GB", label: "16GB + 512GB" },
  ],

  // Huawei Mate
  "Mate 40": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Mate 40 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Mate 40 Pro+": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Mate X2": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Mate 50": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Mate 50 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Mate 60": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Mate 60 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Mate X3": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Mate X5": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Mate 70": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Mate 70 Pro": [
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Mate 80": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Mate 80 Pro": [
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Mate XT": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Mate XTs": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],

  // Huawei P
  P40: [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "P40 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "P40 Pro+": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  P50: [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "P50 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  P60: [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "P60 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pura 70": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Pura 70 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pura 70 Ultra": [
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pura 80": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Pura 80 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pura 80 Ultra": [
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pura 90": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Pura 90 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Pura 90 Ultra": [
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],

  // Xiaomi Flagship
  "Mi 10": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Mi 10 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Mi 10 Ultra": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Mi 11": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Mi 11 Ultra": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Mi 11T Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Xiaomi 12": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Xiaomi 12 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Xiaomi 12T Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Xiaomi 13": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Xiaomi 13 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Xiaomi 13T Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Xiaomi 14": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Xiaomi 14 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Xiaomi 14 Ultra": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Xiaomi 14T Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
  "Xiaomi 15": [
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "12GB+512GB", label: "12GB + 512GB" },
  ],
  "Xiaomi 15 Pro": [
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "16GB+512GB", label: "16GB + 512GB" },
    { value: "16GB+1TB", label: "16GB + 1TB" },
  ],
  "Xiaomi 15 Ultra": [
    { value: "16GB+512GB", label: "16GB + 512GB" },
    { value: "16GB+1TB", label: "16GB + 1TB" },
  ],
  "Xiaomi 17": [
    { value: "12GB+256GB", label: "12GB + 256GB" },
    { value: "16GB+512GB", label: "16GB + 512GB" },
    { value: "16GB+1TB", label: "16GB + 1TB" },
  ],

  // Redmi Note
  "Redmi Note 9": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
  ],
  "Redmi Note 9 Pro": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
  ],
  "Redmi Note 9S": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
  ],
  "Redmi Note 10": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
  ],
  "Redmi Note 10 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Redmi Note 10S": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
  ],
  "Redmi Note 11": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
  ],
  "Redmi Note 11 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Redmi Note 11S": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Redmi Note 12": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Redmi Note 12 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Redmi Note 12S": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Redmi Note 13": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Redmi Note 13 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Redmi Note 13 Pro+": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Redmi Note 14": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Redmi Note 14 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Redmi Note 14 Pro+": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],

  // Poco
  "Poco X3": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
  ],
  "Poco F2 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Poco F3": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Poco X3 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Poco M3": [
    { value: "64GB", label: "64GB" },
    { value: "128GB", label: "128GB" },
  ],
  "Poco F4": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Poco F4 GT": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Poco X4 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Poco M4 Pro": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Poco F5": [{ value: "256GB", label: "256GB" }],
  "Poco F5 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Poco X5 Pro": [{ value: "256GB", label: "256GB" }],
  "Poco M5": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Poco F6": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Poco F6 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Poco X6 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Poco M6 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Poco F7": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Poco X7": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Poco X7 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Poco M7": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Poco M8 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
  ],
  "Poco M8": [
    { value: "128GB", label: "128GB" },
    { value: "256GB", label: "256GB" },
  ],
  "Poco F8 Pro": [
    { value: "256GB", label: "256GB" },
    { value: "512GB", label: "512GB" },
    { value: "1TB", label: "1TB" },
  ],
};
