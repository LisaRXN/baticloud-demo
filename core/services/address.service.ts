import { UseFormSetValue } from "react-hook-form";
import { Address } from "../domain/entities/customer";
import { CustomerFormValues } from "@/schemas/customer.schema";


export class AddressService {
  public addressTypeOptions = [
    { value: "principal", label: "Principale" },
    { value: "billing", label: "Facturation" },
    { value: "shipping", label: "Livraison" },
    { value: "other", label: "Autre" },
  ];

    //Ne garder qu'une adresse isDefault
    toggleIsDefaultAddress = (index: number, addresses:Address[] | undefined, setValue:UseFormSetValue<CustomerFormValues>) => {
      addresses?.forEach((_, i) => {
        if (index === i) {
          setValue(`addresses.${index}.isDefault`, true);
        } else {
          setValue(`addresses.${i}.isDefault`, false);
        }
      });
    };
  

    //Ne proposer qu'une adresse principale en option
     handleOptionsAddressTypes = (addresses:Address[] | undefined, index: number) => {
      const isPrincipal: boolean =
        addresses?.some((a, i) => a.addressType === "principal" && i != index) ||
        false;
      return isPrincipal
        ? this.addressTypeOptions.filter((option) => option.value != "principal")
        : this.addressTypeOptions;
    };


    handleDefaultAddress = (addresses:Address[] | undefined, setValue:UseFormSetValue<CustomerFormValues>) => {
      if (addresses?.length === 1 && addresses[0].addressType === "") {
        setValue("addresses.0.addressType", "principal");
      }
  
      if (addresses && addresses?.length > 1){
        addresses?.forEach( (a,i) => a.addressType === "" ? setValue(`addresses.${i}.addressType`, "shipping") : null)
      }
  
      const isDefaultAddress = addresses?.some((a) => a.isDefault);
      if (!isDefaultAddress) {
        setValue("addresses.0.isDefault", true);
      }
    }

}
