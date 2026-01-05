import { ChangeEvent, RefObject, useEffect, useState } from "react";
import FormSelect from "../../customers/new-customer/_components/FormSelect";
import { useForm } from "react-hook-form";
import { ProductFormValues, ProductSchema } from "@/schemas/product.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "../../customers/new-customer/_components/FormInput";
import FormTextArea from "@/components/form/FormTextArea";
import IconColorButton from "@/components/button/IconColorButton";
import { useTokenProvider } from "@/components/providers/token-provider";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteProductFn,
  getAllProductCategoriesFn,
  getProductByIdFn,
  updateProductFn,
} from "@/core/infrastructure/gateways/product.gateway";
import { CategoryOption } from "./NewProductModal";
import { toast } from "sonner";
import { QuotesService } from "@/core/services/quotes.service";

interface EditProductModalProps {
  productId: string;
  handleCloseModal: (ref: RefObject<HTMLDialogElement | null>) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
}

const EditProductModal = ({
  productId,
  dialogRef,
  handleCloseModal,
}: EditProductModalProps) => {
  const { getToken } = useTokenProvider();
  const [isError, setError] = useState<string>("");
  const queryClient = useQueryClient();
  const quotesService = new QuotesService();
  const taxOptions = quotesService.getTaxOptions();

  const {
    data: product,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => getProductByIdFn(getToken, productId),
  });

  //Fetch all Categories
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getAllProductCategoriesFn(getToken),
  });

  const categoryOptions: CategoryOption[] = [];
  if (Array.isArray(categories)) {
    categories?.map((category) => {
      const newOption = {
        value: category.id!,
        label: category.name,
      };
      categoryOptions.push(newOption);
    });
  }

  const deleteProduct = async () => {
    await deleteProductFn(getToken, productId);
    queryClient.refetchQueries({ queryKey: ["products"] });
    toast.success("La prestation a été supprimée !");
    handleCloseModal(dialogRef);
  };

  //Déclaration du form
  const {
    register,
    handleSubmit,
    setValue,
    formState: { isDirty, errors },
    reset,
    watch,
  } = useForm({
    resolver: zodResolver(ProductSchema),
    mode: "onSubmit",
  });

  useEffect(() => {
    if (product) {
      reset(product);
      setValue("categoryId", product.categoryId ?? "select");
      setValue("sku", product.sku ?? "");
      setValue("trackInventory", product.trackInventory ?? true);
      setValue("isActive", product.isActive ?? true);
      setValue("minStockLevel", product.minStockLevel ?? 0);
      setValue("createdAt", product.createdAt ?? "");
      setValue("updatedAt", product.updatedAt ?? new Date().toString());
    }
  }, [product, reset, setValue]);

  const onSubmit = async (data: ProductFormValues) => {
    if (!isDirty) {
      toast.info("Aucune modification détectée");
      return;
    }
    try {
      await updateProductFn(getToken, data);
      queryClient.refetchQueries({ queryKey: ["products"] });
      handleCloseModal(dialogRef);
      toast.success("La prestation a été modifiée !");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    }
  };

  const onOptionChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const taxType = e.target.value as
      | "STANDARD"
      | "REDUCED"
      | "SUPER_REDUCED"
      | "EXEMPT";
    const taxRate = quotesService.taxRate(taxType);
    setValue(`taxType`, taxType);
    setValue(`taxRate`, taxRate);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={() => handleCloseModal(dialogRef)}
      className="modal p-2 m-auto rounded-md"
    >
      <div className="modal-box bg-white h-full w-full md:h-4/5 m-auto rounded-md">
        <button
          onClick={() => handleCloseModal(dialogRef)}
          className="btn z-10 btn-sm btn-circle btn-ghost text-zinc-400 absolute right-2 top-2 py-1 px-2 cursor-pointer"
        >
          ✕
        </button>
        <div className="p-5">
          <h3 className="font-bold text-lg mb-4">Editer la prestation</h3>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-start gap-2 w-full"
          >
            <input type="hidden" {...register("id")}></input>
            <input type="hidden" {...register("sku")}></input>
            <input type="hidden" {...register("categoryId")}></input>
            <input type="hidden" {...register("minStockLevel")}></input>
            <input type="hidden" {...register("createdAt")}></input>
            <input type="hidden" {...register("updatedAt")}></input>

            <FormSelect
              registration={register("productType")}
              error={errors.productType}
              options={[
                { value: "product", label: "Produit" },
                { value: "service", label: "Service" },
              ]}
              className="w-full text-sm placeholder:text-sm"
              isFloating={true}
            />
            {categories && (
              <FormSelect
                registration={register("categoryId")}
                error={errors.productType}
                options={categoryOptions}
                className="w-full text-sm placeholder:text-sm"
                placeholder="Sélectionner une catégorie"
                isFloating={true}
              />
            )}
            <FormInput
              registration={register("name")}
              error={errors.name}
              placeholder="Nom de la prestation"
              required
              className="w-full text-sm placeholder:text-sm"
              editValue={watch("name")}
            />
            <FormInput
              registration={register("sku")}
              error={errors.name}
              placeholder="Identifiant SKU"
              required
              className="w-full text-sm placeholder:text-sm"
              editValue={watch("sku")}
            />
            <FormTextArea
              registration={register("description")}
              error={errors.description}
              placeholder="Description de la prestation"
              required
              className="w-full text-sm"
              rows={4}
              editValue={watch("description")}
            />
            <div className="flex items-start justify-start gap-2">
              <FormInput
                registration={register("costPrice", {
                  setValueAs: (v) => (v === "" ? undefined : Number(v)),
                })}
                error={errors.costPrice}
                placeholder="Cout unitaire"
                type="number"
                className="flex-1 text-sm placeholder:text-sm"
                editValue={watch("costPrice")}
              />
              <FormInput
                registration={register("basePrice", {
                  setValueAs: (v) => (v === "" ? undefined : Number(v)),
                })}
                error={errors.basePrice}
                placeholder="Prix unitaire"
                type="number"
                className="flex-1 text-sm placeholder:text-sm"
                editValue={watch("basePrice")}
              />
              <FormSelect
                registration={register("taxType")}
                error={errors.taxType}
                placeholder="Taxes"
                options={taxOptions}
                className="flex-1 w-full text-sm placeholder:text-sm bg-white"
                isFloating={true}
                onChange={(e) => onOptionChange(e)}
              />
            </div>
            <FormInput
              registration={register("unitOfMeasure")}
              error={errors.unitOfMeasure}
              placeholder="Unité de mesure"
              className="flex-1 text-sm placeholder:text-sm"
              editValue={watch("unitOfMeasure")}
            />
            <div className="flex flex-col items-start justify-between gap-2 w-full mt-4">
              <IconColorButton
                type="submit"
                name="Enregistrer la modification"
                variant="default"
                icon="fa-download"
                className="w-full"
              />
              <IconColorButton
                type="button"
                name="Supprimer le produit"
                variant="delete"
                icon="fa-trash"
                className="w-full"
                onClick={() => deleteProduct()}
              />
              <IconColorButton
                type="button"
                name="Annuler la modification"
                className="w-full"
                onClick={() => handleCloseModal(dialogRef)}
              />
            </div>
          </form>
          {isError && (
            <p className="text-rose-500 text-sm mt-4">
              Une erreur est survenue
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
};

export default EditProductModal;
