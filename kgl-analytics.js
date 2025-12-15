// Part A: Higher Order Functions - Data Transformation

// 1. Record Structure
const records = [
    { id: 1, dealNumber: "DN001", productType: "Beans", tonnageInKgs: 5500, processing: "dried" },
    { id: 2, dealNumber: "DN002", productType: "Gnut", tonnageInKgs: 4800, processing: "raw" },
    { id: 3, dealNumber: "DN003", productType: "Cow Peas", tonnageInKgs: 6000, processing: "cooked" },
    { id: 4, dealNumber: "DN004", productType: "Maize", tonnageInKgs: 7200, processing: "dried" },
    { id: 5, dealNumber: "DN005", productType: "Soybeans", tonnageInKgs: 5800, processing: "raw" }
];

// 2. Use `map()` to create a new structure with totalWeight
const transformedRecords = records.map(record => ({
    ...record,
    totalWeight: record.tonnageInKgs * 1.05 // Adding 5% for storage loss
}));

console.log("Transformed Records:", transformedRecords);

// 3. Use `filter()` to find records for product type "Beans"
const filteredBeans = records.filter(record => record.productType === "Beans");
console.log("Filtered Records (Beans):", filteredBeans);

// 4. Calculate total tonnage
const totalTonnage = records.reduce((sum, record) => sum + record.tonnageInKgs, 0);
console.log("Total Tonnage:", totalTonnage);

// Part B: Unique Data Management

// Unique Product Names
const uniqueProductNames = [...new Set(records.map(record => record.productType))];
console.log("Unique Product Names:", uniqueProductNames);

// Find the total cost for all records
const totalCosts = transformedRecords.reduce((sum, record) => sum + (record.totalWeight * 0.5), 0); // Assume 0.5 is the cost factor
console.log("Total Costs:", totalCosts);

// Part C: Maps for Price Management

// 1. Create kgPriceList Map
const kgPriceList = new Map([
    ["Beans", 5500],
    ["Gnut", 4800],
    ["Cow Peas", 6000],
    ["Maize", 7200],
    ["Soybeans", 5800]
]);

// 2. Function to calculate sale total
function calculateSaleTotal(productName, tonnageInKgs) {
    const pricePerKg = kgPriceList.get(productName);
    if (pricePerKg) {
        return pricePerKg * tonnageInKgs;
    }
    return "Product not found";
}

// Example usage of calculateSaleTotal
console.log("Total for Beans (1000kg):", calculateSaleTotal("Beans", 1000));
console.log("Total for Gnut (800kg):", calculateSaleTotal("Gnut", 800));

// 3. Calculate highest price
const highestPrice = Math.max(...Array.from(kgPriceList.values()));
console.log("Highest Price:", highestPrice);

// 4. Iterate through kgPriceList Map
kgPriceList.forEach((price, name) => {
    console.log(`Product: ${name}, Price: ${price} Ugx`);
});
