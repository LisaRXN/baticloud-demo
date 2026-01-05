export interface Address {
  id?: string | null;
  addressType: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state?: string;
  postalCode?: string;
  country: string;
  isDefault?: boolean;
  markForDeletion?: boolean;
  createdAt?: Date | string | null;
  updatedAt?: Date | string | null;
}

export interface Contact {
  id?: string | null;
  firstName: string;
  lastName: string;
  title?: string;
  email?: string;
  phone?: string;
  mobile?: string;
  isPrimary?: boolean;
  notes?: string;
  createdAt?: Date | string | null; 
  updatedAt?: Date | string | null;
  markForDeletion?: boolean;
}

export class Customer {
  constructor(
    public readonly id: string | null,
    public readonly customerNumber: string = "",
    public readonly name: string,
    public readonly email: string,
    public readonly phone: string = "",
    public readonly mobile: string = "",
    public readonly fax: string | null = null,
    public readonly website: string | null = null,
    public readonly taxId: string | null = null,
    public readonly paymentTerms: number = 0,
    public readonly creditLimit: number = 0,
    public readonly customerType: string = "individual",
    public readonly industry: string = "",
    public readonly notes: string = "",
    public readonly isActive: boolean = true,
    public readonly createdAt: Date | string | null = new Date(),
    public readonly updatedAt: Date | string | null = new Date(),
    public readonly siret: string | null = null,
    public readonly rgpdConsentDate: Date | string | null = null,
    public readonly rgpdConsentType: string | null = null,
    public readonly addresses: Address[] = [],
    public readonly contacts: Contact[] = []
  ) {}

  toPlain() {
    return {
      id: this.id ?? null,
      customerNumber: this.customerNumber || "",
      name: this.name,
      email: this.email || "",
      phone: this.phone || "",
      mobile: this.mobile || "",
      fax: this.fax ?? "",
      website: this.website ?? "",
      taxId: this.taxId ?? "",
      paymentTerms: this.paymentTerms ?? 0,
      creditLimit: this.creditLimit ?? 0,
      customerType: this.customerType || "individual",
      industry: this.industry || "",
      notes: this.notes || "",
      isActive: this.isActive ?? true,
      createdAt: this.createdAt ?? new Date(),
      updatedAt: this.updatedAt ?? new Date(),
      siret: this.siret ?? "",
      rgpdConsentDate: this.rgpdConsentDate ?? null,
      rgpdConsentType: this.rgpdConsentType ?? "",
      addresses: this.addresses.map(addr => ({
        id: addr.id ?? null,
        addressType: addr.addressType || "",
        addressLine1: addr.addressLine1 || "",
        addressLine2: addr.addressLine2 || "",
        city: addr.city || "",
        state: addr.state || "",
        postalCode: addr.postalCode || "",
        country: addr.country || "",
        isDefault: addr.isDefault ?? false,
        markForDeletion: addr.markForDeletion ?? false,
        createdAt: addr.createdAt ?? null,
        updatedAt: addr.updatedAt ?? null
      })),
      contacts: this.contacts.map(cont => ({
        id: cont.id ?? null,
        firstName: cont.firstName || "",
        lastName: cont.lastName || "",
        title: cont.title || "",
        email: cont.email || "",
        phone: cont.phone || "",
        mobile: cont.mobile || "",
        isPrimary: cont.isPrimary ?? false,
        notes: cont.notes || "",
        createdAt: cont.createdAt ?? null,
        updatedAt: cont.updatedAt ?? null
      }))
    };
  }

  static fromJSON(json: any): Customer {
    return new Customer(
      json.id ?? null,
      json.customerNumber ?? "",
      json.name,
      json.email ?? "",
      json.phone ?? "",
      json.mobile ?? "",
      json.fax ?? null,
      json.website ?? null,
      json.taxId ?? null,
      json.paymentTerms ?? 0,
      json.creditLimit ?? 0,
      json.customerType ?? "individual",
      json.industry ?? "",
      json.notes ?? "",
      json.isActive ?? true,
      json.createdAt ? new Date(json.createdAt) : new Date(),
      json.updatedAt ? new Date(json.updatedAt) : new Date(),
      json.siret ?? null,
      json.rgpdConsentDate ? new Date(json.rgpdConsentDate) : null,
      json.rgpdConsentType ?? null,
      json.addresses ?? [],
      json.contacts ?? []
    );
  }
}
