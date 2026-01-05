import { z } from "zod"

//Erreurs génériques de zod

export type FieldErrors<T> = {
    [K in keyof T]?: string[]
}

export type ActionState<TOutput> = {
    fieldErrors?: Record<string, string[] | undefined>;  
    error?: string | null;
    data?: TOutput;
}

export function extractFieldErrors<T>(error: z.ZodError<T>): Record<string, string[]> {
    const tree = z.treeifyError(error);
    const fieldErrors: Record<string, string[]> = {};
  
    if ("items" in tree && tree.items) {
      for (const key in tree.items) {
        const item = tree.items[key];
  
        // si item existe et a un tableau errors
        fieldErrors[key] = item && "errors" in item && Array.isArray(item.errors)
          ? item.errors
          : [];
      }
    }
  
    return fieldErrors;
  }


export const createSafeAction = <TInput, TOutput>(
    schema: z.Schema<TInput>,
    handler: (validatedData: TInput) => Promise<ActionState<TOutput>>
) => {

    return async (data: TInput): Promise<ActionState<TOutput>> => {

        const validationResult = schema.safeParse(data);

        if (!validationResult.success) {
            return {
              fieldErrors: extractFieldErrors(validationResult.error),
            };
          }
      
        
        return handler(validationResult.data)
    }
}