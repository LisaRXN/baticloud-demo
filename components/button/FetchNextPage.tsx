interface FetchNextPageProps {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
}
const FetchNextPage = ({
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
}: FetchNextPageProps) => {
  return (
    <div className="flex items-center justify-center gap-2 w-full">
      {hasNextPage && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="px-4 py-2 bg-mypurple text-white rounded-lg text-sm cursor-pointer"
          >
            {isFetchingNextPage ? "Chargement..." : "Voir plus de résultats"}
          </button>
        </div>
      )}
    </div>
  );
};

export default FetchNextPage;
