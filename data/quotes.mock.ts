import {
  LineItem,
  TaxBreakdownEntry,
  QuoteDetail,
} from "@/core/domain/entities/quote";
import { ProductsMock } from "@/data/products.mock";
import { customersMock } from "@/data/customers.mock";
import { Product } from "@/core/domain/entities/product";

const now = new Date();

/* ----------------------------------------
 * Helpers
 * -------------------------------------- */


const getRandomProducts = (count: number): Product[] =>
  [...ProductsMock]
    .filter((p) => p.isActive)
    .sort(() => 0.5 - Math.random())
    .slice(0, count);

const taxConfigByType: Record<
  Product["productType"],
  { taxType: LineItem["taxType"]; taxRate: number }
> = {
  service: { taxType: "STANDARD", taxRate: 21 },
  produit: { taxType: "REDUCED", taxRate: 10 },
};


/* ----------------------------------------
 * LineItems
 * -------------------------------------- */

const generateLineItemsFromProducts = (count: number): LineItem[] =>
  getRandomProducts(count).map((product, index) => {
    const tax = taxConfigByType[product.productType];

    const unitPrice = product.basePrice ?? 0; // ✅ garanti number

    return {
      id: `li-${product.id}-${index + 1}`,
      sortOrder: index + 1,
      lineItemType: product.productType === "service" ? "SERVICE" : "PRODUCT",
      productId: product.id,
      title: product.name,
      description: product.description,
      unitOfMeasure: product.unitOfMeasure ?? "unit",
      quantity:
        product.productType === "service"
          ? 1
          : Math.floor(Math.random() * 5) + 1,
      unitPrice,
      taxType: tax.taxType,
      taxRate: tax.taxRate,
    };
  });

/* ----------------------------------------
 * Calculs financiers
 * -------------------------------------- */

const calculateTotals = (lineItems: LineItem[]) => {
  const subtotalAmount = lineItems.reduce(
    (sum, li) => sum + li.quantity * li.unitPrice,
    0
  );

  const taxAmount = lineItems.reduce(
    (sum, li) =>
      sum + ((li.taxRate ?? 0) / 100) * li.quantity * li.unitPrice,
    0
  );

  return {
    subtotalAmount,
    taxAmount,
    totalAmount: subtotalAmount + taxAmount,
  };
};

const calculateTaxBreakdown = (
  lineItems: LineItem[]
): TaxBreakdownEntry[] => {
  const grouped = new Map<LineItem["taxType"], LineItem[]>();

  lineItems.forEach((li) => {
    if (!grouped.has(li.taxType)) {
      grouped.set(li.taxType, []);
    }
    grouped.get(li.taxType)!.push(li);
  });

  return Array.from(grouped.entries()).map(([taxType, items]) => {
    const taxRate = items[0].taxRate ?? 0;
    const subtotal = items.reduce(
      (sum, li) => sum + li.quantity * li.unitPrice,
      0
    );

    return {
      taxType,
      taxRate,
      subtotal,
      taxAmount: (taxRate / 100) * subtotal,
    };
  });
};

/* ----------------------------------------
 * Quotes mock
 * -------------------------------------- */

export const quotesMock: QuoteDetail[] = Array.from({ length: 10 }).map(
  (_, i) => {
    const lineItems = generateLineItemsFromProducts(3);
    const { subtotalAmount, taxAmount, totalAmount } =
      calculateTotals(lineItems);
    const taxBreakdown = calculateTaxBreakdown(lineItems);

     const customer = customersMock[i % customersMock.length];


    return {
      id: `quote-${i + 1}`,
      customerId: customer.id || `customer-${i + 1}`,
      customerName: customer.name || `Customer ${i + 1}`,
      quoteNumber: 1000 + i,
      title: `Quote Title ${i + 1}`,
      description: `Description for quote ${i + 1}`,
      status: ["draft", "sent", "approved", "rejected"][
        i % 4
      ] as QuoteDetail["status"],

      quoteAddressStreet: `${100 + i} Main St`,
      quoteAddressCity: "Cityville",
      quoteAddressPostalCode: `1234${i}`,
      quoteAddressCountry: "Countryland",

      quoteDate: now.toISOString(),
      validUntil: new Date(
        now.getTime() + 7 * 24 * 60 * 60 * 1000
      ).toISOString(),

      subtotalAmount,
      taxAmount,
      totalAmount,

      convertedToJobId: null,

      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),

      lineItems,
      taxBreakdown,

      notes: `Notes for quote ${i + 1}`,
      internalNotes: `Internal notes for quote ${i + 1}`,
    };
  }
);
