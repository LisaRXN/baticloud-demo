import { useCallback, useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { uploadLogoFn } from "@/core/infrastructure/gateways/company.gateway";
import { useTokenProvider } from "@/components/providers/token-provider";
import { toast } from "sonner";
import Image from "next/image";
import { useQueryClient } from "@tanstack/react-query";
import PenButton from "@/components/button/PenButton";
import IconColorButton from "@/components/button/IconColorButton";

interface LogoProps {
  logo: string | undefined;
}

const Logo = ({ logo }: LogoProps) => {
  const { getToken } = useTokenProvider();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const queryClient = useQueryClient();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleUpload = async (file: File) => {
    try {
      const formData = new FormData();
      formData.append("file", file);

      await uploadLogoFn(getToken, formData);
      toast.success("L'image a été enregistrée !");
      queryClient.invalidateQueries({ queryKey: ["logo"], exact: false });
    } catch {
      toast.error("Erreur lors du téléchargement.");
    }
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (!acceptedFiles.length) return;
    const file = acceptedFiles[0];
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file)); // preview
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  const openFileDialog = () => {
    inputRef.current?.click();
  };

  const handleCancel = () => {
    setPreviewUrl(null);
    setSelectedFile(null);
  };

  useEffect(() => {
    handleCancel();
  }, [logo]);

  return (
    <div className="flex-1 rounded-xl p-5 border border-zinc-300 w-full">
      {/* ------------ DROPZONE -------------- */}
      <div {...getRootProps()} className="drop-zone">
        <div className="flex items-start justify-between ">
          <h2 className="text-lg font-semibold font-jakarta mb-5">Logo</h2>
          <PenButton onClick={() => openFileDialog()} />
        </div>
        <div className="flex flex-col items-start justify-start gap-6 lg:gap-6 mt-2 lg:mt-0">
          <p>Cliquer pour télécharger ou glisser et déposer votre image :</p>
          {logo || previewUrl ? (
            <div className="flex flex-col items-center gap-3 self-center cursor-pointer">
              <input {...getInputProps()} />
              <Image
                src={previewUrl ? (previewUrl as string) : (logo as string)}
                alt="Preview du logo"
                width={180}
                height={150}
                className="rounded-2xl object-contain"
              />
            </div>
          ) : (
            <div
              {...getRootProps()}
              className={`drop-zone bg-zinc-300 rounded-2xl flex flex-col gap-2 items-center justify-center h-[150px] w-[150px] p-5 self-center cursor-pointer hover:bg-zinc-400 transition ${
                isDragActive ? "bg-zinc-400" : ""
              }`}
            >
              <input {...getInputProps()} />

              <div className="drop-files border-white border-4 rounded-2xl flex items-center justify-center h-1/2 w-1/2">
                <i className="fa fa-solid fa-plus text-white text-xl font-extrabold"></i>
              </div>

              <span className="text-white text-xs text-center font-semibold">
                Ajouter une image
              </span>
            </div>
          )}
        </div>
      </div>
      {/* ------------ FIN DROPZONE -------------- */}
      {previewUrl && selectedFile && (
        <div className="flex items-start justify-between gap-2 w-full mt-4">
          <IconColorButton
            type="button"
            name="Annuler"
            className=""
            onClick={() => handleCancel()}
          />
          <IconColorButton
            type="button"
            name="Enregistrer"
            variant="default"
            icon="fa-download"
            className=""
            onClick={() => handleUpload(selectedFile)}
          />{" "}
        </div>
      )}
    </div>
  );
};

export default Logo;
