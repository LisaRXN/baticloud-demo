import { useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  FieldError,
  FieldValues,
  Path,
  PathValue,
  UseFormRegisterReturn,
  UseFormSetValue,
} from "react-hook-form";
import { useTokenProvider } from "@/components/providers/token-provider";
import { Assignment } from "@/core/domain/entities/assigment";
import { getAssignmentFn } from "@/core/infrastructure/gateways/job.gateway";

interface AssignmentInputScrollProps<T extends FieldValues> {
  setValue: UseFormSetValue<T>;
  jobId: string;
  registration?: UseFormRegisterReturn;
  error?: FieldError;
  required?: boolean;
  className?: string;
  index?: number;
  disabled?: boolean;
  editValue?: boolean | string;
}
const AssignmentInputScroll = <T extends FieldValues>({
  setValue,
  jobId,
  registration,
  required,
  error,
  className,
  disabled,
  editValue,
}: AssignmentInputScrollProps<T>) => {
  const { getToken } = useTokenProvider();
  const [showDropdown, setShowDropdown] = useState(false);
  const [focused, setFocused] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<Assignment | null>(null);

  const dropdownRef = useRef<HTMLUListElement | null>(null);

  const isFloating =
    focused || search.length > 0 || (editValue?.toString().length ?? 0) > 0;

  //Fetch Assignment
  const { data: assignments } = useQuery({
    queryKey: ["assignments"],
    queryFn: () => getAssignmentFn(getToken, jobId),
    enabled: !!jobId,
  });

  const handleSelect = (a: Assignment) => {
    console.log("Assignment", a);
    setSelectedUser(a);
    setValue(`usedByUserId` as Path<T>, a.userId as PathValue<T, Path<T>>, { shouldDirty: true });
    setSearch(`${a.firstName} ${a.lastName}`);
    setShowDropdown(false);
  };

  const handleBlur = () => {
    setFocused(false);
    setShowDropdown(false);
  };

  const findUser = useCallback(() => {
    const user = assignments?.find((user) => user.userId == editValue);
    return user ? `${user.firstName} ${user.lastName}` : "";
  }, [assignments, editValue]);

  useEffect(() => {
    if (editValue != null) {
      setSearch(findUser());
    }
  }, [editValue, findUser]);

  return (
    <div className={className}>
      <div className={`relative w-full text-sm`}>
        <input
          {...registration}
          type="text"
          value={search}
          onChange={(e) => {
            setShowDropdown(true);
            setSearch(e.target.value);
            setSelectedUser(null);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => handleBlur()}
          className={`${className} peer w-full bg-white border rounded-lg px-3 pt-5 pb-1.5 focus:outline-none focus:ring-2 focus:ring-mypurple ${
            error && !selectedUser ? "border-rose-500" : "border-zinc-300"
          }`}
          disabled={disabled}
        />

        <span
          className={`
            absolute left-3 transition-all duration-200 pointer-events-none
            ${
              isFloating
                ? "text-xs top-1 text-mypurple"
                : "text-zinc-400 top-1/2 -translate-y-1/2"
            }
          `}
        >
          Nom de l{"'"}artisant assigné{" "}
          {required && <span className="text-rose-500">*</span>}
          {/* {required && <span className="text-rose-500">*</span>} */}
        </span>

        {(focused || showDropdown) && assignments && assignments.length > 0 && (
          <ul
            ref={dropdownRef}
            className="absolute border mt-1 rounded-lg shadow bg-white w-full z-10 border-zinc-300 max-h-[230px] overflow-scroll"
          >
            <li className="px-2 py-1 font-semibold cursor-pointer border-b border-zinc-200">
              Artisants
            </li>
            {assignments.map((a: Assignment) => (
              <li
                key={a.userId}
                onMouseDown={() => handleSelect(a)}
                onClick={() => handleSelect(a)}
                className="p-2 pl-4 hover:bg-gray-100 cursor-pointer border border-zinc-100"
              >
                <div className="w-full flex items-center justify-between">
                  <div className="flex flex-col">
                    <span>
                      {a.firstName} {a.lastName}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        {showDropdown && assignments?.length == 0 && (
          <ul className="absolute border mt-1 rounded-lg shadow bg-white w-full z-10 border-zinc-300 max-h-[230px] overflow-scroll">
            <li className="p-2 hover:bg-gray-100 cursor-pointer border border-zinc-100">
              Aucun artisant trouvé
            </li>
          </ul>
        )}
      </div>
      {error && !selectedUser && (
        <span className="text-red-500 text-sm">{error?.message}</span>
      )}
    </div>
  );
};

export default AssignmentInputScroll;
