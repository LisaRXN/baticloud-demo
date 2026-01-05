import { ProductCategory } from "@/core/domain/entities/productCategory";

const now = new Date().toISOString();

export const ProductCategoriesMock: ProductCategory[] = [
  {
    id: "cat-electricite",
    name: "Électricité",
    description: "Travaux et fournitures liés aux installations électriques.",
    parentId: null,
    parentName: null,
    isActive: true,
    createdAt: now,
  },
  {
    id: "cat-plomberie",
    name: "Plomberie",
    description: "Installation, rénovation et réparation des réseaux d’eau.",
    parentId: null,
    parentName: null,
    isActive: true,
    createdAt: now,
  },
  {
    id: "cat-construction",
    name: "Maçonnerie & Construction",
    description: "Travaux de construction, maçonnerie et gros œuvre.",
    parentId: null,
    parentName: null,
    isActive: true,
    createdAt: now,
  },
  {
    id: "cat-peinture",
    name: "Peinture",
    description: "Travaux de peinture intérieure et extérieure.",
    parentId: null,
    parentName: null,
    isActive: true,
    createdAt: now,
  },
  {
    id: "cat-isolation",
    name: "Isolation",
    description: "Solutions d’isolation thermique et acoustique.",
    parentId: null,
    parentName: null,
    isActive: true,
    createdAt: now,
  },
];
