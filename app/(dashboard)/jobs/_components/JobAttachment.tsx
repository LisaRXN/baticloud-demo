import FormTextArea from "@/components/form/FormTextArea";
import { JobFormValues } from "@/schemas/job.schema";
import { FieldErrors, UseFormRegister, UseFormWatch } from "react-hook-form";
import CustomerFormTitle from "../../customers/new-customer/_components/CustomerFormTitle";
import { useDropzone } from "react-dropzone";
import AddButton from "@/components/button/AddButton";
import { useCallback, useState } from "react";
import {
  createDocumentFn,
  deleteDocumentFn,
} from "@/core/infrastructure/gateways/document.gateway";
import { useTokenProvider } from "@/components/providers/token-provider";
import { toast } from "sonner";
import TrashButton from "@/components/button/TrashButton";
import { useDocuments } from "@/core/hooks/use-documents";
import { useQueryClient } from "@tanstack/react-query";
import IconColorButton from "@/components/button/IconColorButton";
import Spinner from "@/components/Spinner";

interface AttachmentProps {
  isEditing?: boolean;
  register: UseFormRegister<JobFormValues>;
  errors: FieldErrors<JobFormValues>;
  watch: UseFormWatch<JobFormValues>;
  jobId: string;
}

const JobAttachment = ({
  isEditing,
  register,
  errors,
  watch,
  jobId,
}: AttachmentProps) => {
  const queryClient = useQueryClient();
  const { getToken } = useTokenProvider();
  const { data: documents } = useDocuments(getToken, "jobs", jobId);

  const [files, setFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // --- DROPZONE HANDLER ---
  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(acceptedFiles); // stocke les fichiers avant upload
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    disabled: !isEditing,
    multiple: true,
  });

  // --- API UPLOAD ---
  const handleUploadFile = async () => {
    if (files.length === 0) return;

    setIsLoading(true);

    try {
      for (const file of files) {
        const formData = new FormData();
        const entityType = "jobs";
        const entityId = jobId;
        formData.append("file", file);
        await createDocumentFn({ getToken, formData, entityType, entityId });
      }
      toast.success("Documents enregistrés avec succès !");
      queryClient.refetchQueries({ queryKey: ["documents"] });
      setFiles([]);
    } catch {
      toast.error("Erreur lors de l’upload.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (documentId: string) => {
    try {
      await deleteDocumentFn({ getToken, documentId });
      toast.success("Le document a été supprimé !");
      queryClient.refetchQueries({ queryKey: ["documents"] });
    } catch {
      toast.error("Une erreur est survenue");
    }
  };

  if (isLoading) {
    return <Spinner text="Chargement..." className="pt-20" />;
  }
  return (
    <div className="p-5 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <CustomerFormTitle
          title="Notes et pièces jointes"
          icon="fa-credit-card"
        />
        {files.length > 0 && (
          <AddButton
            name="Enregistrer"
            onClick={handleUploadFile}
            icon="fa-cloud-arrow-up"
          />
        )}
      </div>
      <div className="p-5 bg-zinc-100 rounded-xl w-full flex flex-col gap-2">
        <FormTextArea
          registration={register("notes")}
          error={errors.notes}
          placeholder="Notes et pièces jointes"
          className="w-full text-sm bg-white"
          rows={4}
          editValue={watch("notes")}
          disabled={!isEditing}
        />

        {/* DROPZONE */}
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition 
          ${
            isEditing
              ? "border-zinc-400 bg-white hover:bg-zinc-50"
              : "border-zinc-300 bg-zinc-200 cursor-not-allowed"
          }
        `}
        >
          <input {...getInputProps()} />

          {isDragActive ? (
            <p className="text-sm text-zinc-600">Déposez les fichiers…</p>
          ) : (
            <p className="text-sm text-zinc-600">
              Glissez-déposez vos documents ici, ou cliquez pour sélectionner.
            </p>
          )}
        </div>

        {/* --- LISTE DES FICHIERS SÉLECTIONNÉS --- */}
        <div className="mt-2">
          <ul className="space-y-1">
            {files.length > 0 &&
              files.map((file, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between text-sm text-zinc-700"
                >
                  <span>📎 {file.name}</span>

                  <TrashButton
                    onClick={() =>
                      setFiles((prev) => prev.filter((_, i) => i !== index))
                    }
                  />
                </li>
              ))}
            {documents?.map((d) => (
              <li
                className="flex items-center justify-between text-sm text-zinc-700"
                key={d.id}
              >
                <span> 📎 {d.fileName}</span>
                <TrashButton onClick={() => handleDelete(d.id)} />
              </li>
            ))}
          </ul>
          {files.length > 0 && (
            <div className="flex justify-between w-full mt-3">
              <IconColorButton name="Annuler" onClick={() => setFiles([])} />
              <IconColorButton
                type="button"
                name="Enregistrer"
                onClick={handleUploadFile}
                variant="default"
                icon="fa-cloud-arrow-up"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobAttachment;
