import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "../../customers/new-customer/_components/FormInput";
import MaterialInputScroll from "./MaterialInputScroll";
import { useState } from "react";
import {
  MaterialFormValues,
  MaterialSchema,
} from "../../../../schemas/material.schema";
import FormTextArea from "@/components/form/FormTextArea";
import AddButton from "@/components/button/AddButton";
import {
  createMaterialFn,
  deleteMaterialFn,
  updateMaterialFn,
} from "@/core/infrastructure/gateways/material.gateway";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { useTokenProvider } from "@/components/providers/token-provider";
import AssignmentInputScroll from "./AssignmentInputScroll";
import { Material } from "@/core/domain/entities/material";

interface JobMaterialFormProps {
  jobId: string;
  material?: Material;
  isEditing?: boolean;
  index: number;
  removeMaterial?: (index: number) => void;
}

const JobMaterialForm = ({
  jobId,
  material,
  isEditing,
  index,
  removeMaterial,
}: JobMaterialFormProps) => {
  const { getToken } = useTokenProvider();
  const queryClient = useQueryClient();
  const [isError, setError] = useState<string>("");

  // React Hook Form
  const {
    register,
    setValue,
    handleSubmit,
    watch,
    formState: { errors, isDirty },
  } = useForm<MaterialFormValues>({
    resolver: zodResolver(MaterialSchema),
    mode: "onSubmit",
    defaultValues: {
      productId: material?.productId ?? "",
      title: material?.title ?? "",
      description: material?.description ?? "",
      quantity: material?.quantity ?? 0,
      unitPrice: material?.unitPrice ?? 0,
      unitCost: material?.unitCost ?? 0,
      unitOfMeasure: material?.unitOfMeasure ?? "N/A",
      usageDate: material?.usageDate ?? "",
      usedByUserId: material?.usedByUserId ?? "",
      sortOrder: material?.sortOrder ?? 0,
      notes: material?.notes ?? "",
    },
  });

  const handleTotal = () => {
    const cost = watch(`unitPrice`);
    const quantity = watch(`quantity`);
    return quantity && cost ? quantity * cost : 0;
  };


  const handleDeleteMaterial = async () => {
    if (!material && index != undefined && removeMaterial) {
      removeMaterial(index);
      return;
    }
    try {
      const materialId = material?.id;
      await deleteMaterialFn({ getToken, jobId, materialId });
      queryClient.invalidateQueries({ queryKey: ["job", jobId] });
      toast.success("La prestation a été supprimée!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    }
  };

  const onSubmit = async (data: MaterialFormValues) => {
    if (!isDirty) {
      return;
    }
    const materialId = material?.id;
    const isDateValid = verifyDate(data.usageDate);

    if (!isDateValid) {
      setError("La date d'usage est invalide");
      return;
    }

    try {
      if (materialId) {
        await updateMaterialFn({ getToken, jobId, materialId, material: data });
      } else {
        await createMaterialFn({ getToken, jobId, material: data });

      }
      toast.success("Les modifications ont bien été enregistrées!");
      queryClient.refetchQueries({ queryKey: ["job"] });
      queryClient.invalidateQueries({ queryKey: ["materials", jobId] });
      if (!material && index != undefined && removeMaterial) {
        removeMaterial(index);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    }
  };

  const verifyDate = (dateStr: string | undefined) => {
    if (!dateStr) return false;
    return new Date(dateStr) <= new Date();
  };

  return (
    <div className="p-5 bg-zinc-100 rounded-xl w-full flex flex-col gap-2">
      
      <div className="flex w-full justify-between">
        <div className="flex gap-2 items-center">
          <i className="fa fa-solid fa-toolbox" />
          {material != undefined ? (
            <p className="font-semibold">Prestation n°{index + 1}</p>
          ) : (
            <p className="font-semibold">Nouvelle Prestation</p>
          )}
        </div>
        {isEditing && (
          <div className="flex gap-2">
            <AddButton
              name="Supprimer"
              icon="fa-trash"
              variant="delete"
              onClick={() => handleDeleteMaterial()}
            />
            <AddButton
              name="Enregistrer"
              icon="fa-download"
              onClick={handleSubmit(onSubmit)}
            />
          </div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-2 w-full">
        <input type="hidden" {...register("unitCost")}></input>
        <input type="hidden" {...register("title")} />

        <div className="flex-1">
          <MaterialInputScroll<MaterialFormValues>
            error={errors.title}
            setValue={setValue}
            editValue={watch(`title`)}
            className="flex-1 bg-white"
            required
            disabled={!isEditing}
            productId={material?.productId}
          />
        </div>

        <div className="lg:w-1/2 flex w-full items-start gap-2">
          <FormInput
            type="number"
            step="any"
            registration={register("quantity", {
              setValueAs: (v) => (v === "" ? undefined : Number(v)),
            })}
            error={errors.quantity}
            placeholder="Quantité"
            required
            disabled={!isEditing}
            editValue={watch("quantity")}
            className="flex-1 text-sm placeholder:text-sm bg-white"
          />
          <FormInput
            registration={register(`unitOfMeasure`)}
            error={errors.unitOfMeasure}
            placeholder="Unité"
            required
            disabled={!isEditing}
            editValue={watch(`unitOfMeasure`)}
            className="flex-1 text-sm placeholder:text-sm bg-white"
          />

          <FormInput
            type="number"
            registration={register("unitPrice", {
              setValueAs: (v) => (v === "" ? undefined : Number(v)),
            })}
            error={errors.unitPrice}
            placeholder="Prix unitaire"
            step="0.01"
            required
            disabled={!isEditing}
            editValue={watch("unitPrice")}
            className="flex-1 text-sm placeholder:text-sm bg-white"
          />

          <FormInput
            placeholder="Total"
            className="flex-1 text-sm placeholder:text-sm bg-white"
            disabled
            editValue={true}
            value={handleTotal()}
          />
        </div>

      </div>

        <FormTextArea
          registration={register("description")}
          error={errors.description}
          placeholder="Description du matériel"
          className="w-full text-sm bg-white"
          rows={4}
          editValue={watch("description")}
          disabled={!isEditing}
        />
        <div className="flex gap-2">
          <AssignmentInputScroll
            jobId={jobId}
            setValue={setValue}
            editValue={watch("usedByUserId")}
            error={errors.usedByUserId}
            className="flex-1"
          />

          <FormInput
            type="date"
            registration={register("usageDate")}
            error={errors.usageDate}
            placeholder="Date d'usage"
            required
            className="flex-1 text-sm placeholder:text-sm bg-white"
            editValue={true}
            disabled={!isEditing}
          />
        </div>
      {isError && <p className="text-rose-500 text-sm">{isError}</p>}

      <input type="hidden" {...register("unitCost", { valueAsNumber: true })} />
    </div>
  );
};

export default JobMaterialForm;
