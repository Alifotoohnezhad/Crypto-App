function Pagination({ page, setPage }) {
  const previousHandler = () => {
    if (page <= 1) return;
    setPage((page) => page - 1);
  };
  const nextHandler = () => {
    if (page >= 10) return;
    setPage((page) => page + 1);
  };
  return (
    <div className="w-full flex justify-center mt-20  items-center">
      <div className="flex w-96 justify-between items-center  ">
        <button
          className={`${page == 1 ? "opacity-[0.3]" : ""} w-20 bg-[#3874ff] text-white border-none py-1.5 px-2.5 rounded-sm text-[1rem] cursor-pointer`}
          onClick={previousHandler}
        >
          Previous
        </button>
        <p className={`border border-solid border-[#3874ff] w-6 text-center rounded-sm ${page === 1 ? "bg-[#3874ff]" : ""}`}>1</p>
        <p className={`border border-solid border-[#3874ff] w-6 text-center rounded-sm ${page === 2 ? "bg-[#3874ff]" : ""}`}>2</p>
        {page > 2 && page < 9 && (
          <>
            <span>...</span>
            <p className="border border-solid border-[#3874ff] w-6 text-center rounded-sm bg-[#3874ff]">{page}</p>
          </>
        )}
        <span>...</span>
        <p className={`border border-solid border-[#3874ff] w-6 text-center rounded-sm ${page === 9 ? "bg-[#3874ff]" : ""}`}>9</p>
        <p className={`border border-solid border-[#3874ff] w-6 text-center rounded-sm ${page === 10 ? "bg-[#3874ff]" : ""}`}>10</p>

        <button
          className={`${page == 10 ? "opacity-[0.3]" : ""} w-20 bg-[#3874ff] text-white border-none py-1.5 px-2.5 rounded-sm text-[1rem] cursor-pointer`}
          onClick={nextHandler}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Pagination;
