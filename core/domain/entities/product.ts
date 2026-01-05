export interface Product {
  id: string;                // UUID du produit
  categoryId?: string;        // UUID de la catégorie
  categoryName?: string;      // Nom de la catégorie
  sku: string;               // Code produit unique
  name: string;              // Nom du produit
  description: string;       // Description du produit
  productType: string;       // Type (service, produit, etc.)
  unitOfMeasure?: string;     // Unité de mesure (kg, unité, litre, etc.)
  basePrice?: number;         // Prix de vente de base
  costPrice?: number;         // Prix de revient
  trackInventory?: boolean;   // Suivi du stock activé ou non
  currentStock?: number;      // Stock actuel
  minStockLevel?: number;     // Niveau minimum de stock
  isActive?: boolean;         // Produit actif ou non
  createdAt?: string;         // Date de création (ISO string)
  updatedAt?: string;         // Date de mise à jour (ISO string)
  }
