import JobMaterialForm from "./JobMaterialForm";
import { useTokenProvider } from "@/components/providers/token-provider";
import CustomerFormTitle from "../../customers/new-customer/_components/CustomerFormTitle";
import AddButton from "@/components/button/AddButton";
import { useState } from "react";
import { useMaterial } from "@/core/hooks/use-materials";

interface JobMaterialsProps {
  jobId: string;
  isEditing?: boolean;
}

const JobMaterials = ({ jobId, isEditing }: JobMaterialsProps) => {
  const { getToken } = useTokenProvider();
  const [materialForms, setMaterialForms] = useState<number[]>([]);

  const addMaterial = () => {
    setMaterialForms((prev) => [...prev, prev.length]);
  };
  const removeMaterial = (index: number) => {
    setMaterialForms((prev) => prev.filter((i) => i !== index));
  };

  //Fetch Materials
  const { data: materials } = useMaterial(getToken, jobId);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <CustomerFormTitle title="Description du matériel" icon="fa-toolbox" />
        {isEditing && (
          <AddButton
            name="Ajouter une prestation"
            icon="fa-plus"
            onClick={addMaterial}
          />
        )}
      </div>
      {materials &&
        materials?.length > 0 &&
        materials.map((m, i) => (
          <JobMaterialForm
            key={m.id}
            index={i}
            material={m}
            jobId={jobId}
            isEditing={isEditing}
          />
        ))}

      {materialForms.map((m, i) => (
        <JobMaterialForm
          key={m}
          index={i}
          isEditing={isEditing}
          jobId={jobId}
          removeMaterial={removeMaterial}
        />
      ))}
    </div>
  );
};

export default JobMaterials;
