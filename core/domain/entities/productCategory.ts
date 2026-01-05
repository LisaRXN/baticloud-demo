export interface ProductCategory {
    id?: string;             // Identifiant unique de la catégorie
    name: string;           // Nom de la catégorie
    description: string;    // Description de la catégorie
    parentId: string | null; // UUID de la catégorie parente (null si racine)
    parentName?: string | null; // Nom de la catégorie parente (null si racine)
    isActive: boolean;      // Statut actif/inactif
    createdAt?: string;      // Date de création (ISO string)
    updatedAt?: string;      // Date de dernière mise à jour (ISO string)
  }
  