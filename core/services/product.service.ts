export class ProductService {

generateUniqueSku(name: string, existingSkus: string[]): string {
    // On prend les 3 premières lettres du nom + un nombre aléatoire
    const baseSku = name
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "") // on retire les caractères spéciaux
      .slice(0, 3);
  
    let sku: string;
    let counter = 1;
  
    do {
      // On ajoute un nombre pour éviter les doublons
      sku = `${baseSku}${String(counter).padStart(3, "0")}`;
      counter++;
    } while (existingSkus.includes(sku));
  
    return sku;
  }
  
}