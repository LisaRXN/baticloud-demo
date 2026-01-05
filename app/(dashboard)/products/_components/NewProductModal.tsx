import { RefObject, useState } from "react";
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
  createProductFn,
  getAllProductCategoriesFn,
} from "@/core/infrastructure/gateways/product.gateway";
import CategoryForm from "./CategoryForm";
import { toast } from "sonner";

export type CategoryOption = {
  value: string;
  label: string;
};

interface NewProductModalProps {
  handleCloseModal: (ref: RefObject<HTMLDialogElement | null>) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
}

const NewProductModal = ({
  dialogRef,
  handleCloseModal,
}: NewProductModalProps) => {
  const { getToken } = useTokenProvider();
  const [isError, setError] = useState<string>("");
  const queryClient = useQueryClient();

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

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ProductSchema),
    mode: "onSubmit",
    defaultValues: {
      productType: "select",
      categoryId: "select",
      sku: "",
      unitOfMeasure: "",
      minStockLevel: 0,
      isActive: true,
      trackInventory: false,
    },
  });

  const onSubmit = async (data: ProductFormValues) => {
    try {
      await createProductFn(getToken, data);
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("La prestation a été enregistrée !");
      handleCloseModal(dialogRef);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={() => handleCloseModal(dialogRef)}
      className="modal p-2 m-auto rounded-md md:min-w-[500px]"
    >
      <div className="modal-box bg-white h-full w-full md:h-4/5 m-auto rounded-md">
        <button
          onClick={() => handleCloseModal(dialogRef)}
          className="btn z-10 btn-sm btn-circle btn-ghost text-zinc-400 absolute right-2 top-2 py-1 px-2 cursor-pointer"
        >
          ✕
        </button>
        <div className="p-5 flex flex-col gap-2 w-full">
          <h3 className="font-bold text-lg mb-2">
            Ajouter une nouvelle prestation
          </h3>
          {/* <p className="py-4">
            Press ESC key or click the button below to close
          </p> */}
          <CategoryForm />
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-start gap-2 w-full"
          >
            <input type="hidden" {...register("sku")}></input>

            <FormSelect
              registration={register("productType")}
              error={errors.productType}
              options={[
                { value: "product", label: "Produit" },
                { value: "service", label: "Service" },
              ]}
              className="w-full text-sm placeholder:text-sm"
              placeholder="Sélectionner le type de prestation"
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
            />
            <FormTextArea
              registration={register("description")}
              error={errors.description}
              placeholder="Description de la prestation"
              required
              className="w-full text-sm flex-1"
              rows={4}
            />
            <div className="flex items-start justify-start gap-2 w-full">
              <FormInput
                registration={register("costPrice", {
                  setValueAs: (v) => (v === "" ? undefined : Number(v)),
                })}
                error={errors.costPrice}
                placeholder="Cout unitaire"
                type="number"
                className="flex-1 text-sm placeholder:text-sm"
              />
              <FormInput
                registration={register("basePrice", {
                  setValueAs: (v) => (v === "" ? undefined : Number(v)),
                })}
                error={errors.basePrice}
                placeholder="Prix unitaire"
                type="number"
                className="flex-1 text-sm placeholder:text-sm"
              />
            </div>
            <FormInput
              registration={register("unitOfMeasure")}
              error={errors.unitOfMeasure}
              placeholder="Unité de mesure"
              className="flex-1 text-sm placeholder:text-sm"
            />
            <div className="flex items-start justify-between gap-2 w-full mt-4">
              <IconColorButton
                type="button"
                name="Annuler"
                onClick={() => handleCloseModal(dialogRef)}
              />
              <IconColorButton
                type="submit"
                name="Enregistrer"
                variant="default"
                icon="fa-download"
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

export default NewProductModal;
