export default function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  return (
    <div className="flex justify-center gap-4 mt-8">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
        className="bg-gray-700 px-4 py-2 rounded disabled:opacity-50"
      >
        Prev
      </button>

      <span className="text-xl">
        {currentPage} / {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
        className="bg-gray-700 px-4 py-2 rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}