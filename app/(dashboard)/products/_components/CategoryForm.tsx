import IconColorButton from "@/components/button/IconColorButton";
import { useTokenProvider } from "@/components/providers/token-provider";
import { createProductCategoryFn } from "@/core/infrastructure/gateways/product.gateway";
import {
  ProductCategoryFormValues,
  ProductCategorySchema,
} from "@/schemas/productCategory.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import FormInput from "../../customers/new-customer/_components/FormInput";

const CategoryForm = () => {
  const { getToken } = useTokenProvider();
  const [newCategory, setNewCategory] = useState(false);
  const [isError, setError] = useState<string>("");
  const queryClient = useQueryClient();

  const {
    register: registerCategory,
    handleSubmit: handleSubmitCategory,
    reset,
    formState: { errors: errorsCategory },
  } = useForm({
    resolver: zodResolver(ProductCategorySchema),
    mode: "onSubmit",
  });

  const onSubmitCategory = async (data: ProductCategoryFormValues) => {
    try {
      await createProductCategoryFn(getToken, data);
      reset();
      queryClient.refetchQueries({ queryKey: ["categories"] });
      setNewCategory(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    }
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <button
        type="button"
        onClick={() => setNewCategory(!newCategory)}
        className="self-end  flex items-center justify-center gap-1 text-xs  p-1.5 text-mypurple border border-zinc-300 rounded-xl hover:bg-mypurple hover:border-mypurple hover:text-white transition-colors duration-300 cursor-pointer"
      >
        <i className="fa-solid fa-plus" />
        <p className="font-semibold">Ajouter une categorie</p>
      </button>
      {newCategory && (
        <form
          onSubmit={handleSubmitCategory(onSubmitCategory)}
          className="p-4 rounded-lg border border-mypurple2/60 w-full flex flex-col gap-2 mb-2"
        >
          {/* <input type="hidden" {...registerCategory("parentId")}></input>
          <input type="hidden" {...registerCategory("isActive")}></input> */}
          <FormInput
            registration={registerCategory("name")}
            error={errorsCategory.name}
            placeholder="Nom de la catégorie"
            required
            className="w-full text-sm placeholder:text-sm bg-white rounded-2xl"
          />
          <FormInput
            registration={registerCategory("description")}
            error={errorsCategory.description}
            placeholder="Description de la catégorie"
            className="w-full text-sm placeholder:text-sm bg-white rounded-2xl"
          />
          <IconColorButton
            type="submit"
            name="Ajouter"
            variant="default"
            icon="fa-plus"
          />
        </form>
      )}
      {isError && <p className="text-rose-500 mt-4">{isError}</p>}
    </div>
  );
};

export default CategoryForm;
