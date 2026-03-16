function Filter({ filter, setFilter }) {

  const textStyle = "text-gray-800 dark:text-white hover:underline";

  return (

    <div className="flex gap-3 mt-3">

      <button
        onClick={() => setFilter("all")}
        className={textStyle}
      >
        Semua
      </button>

      <button
        onClick={() => setFilter("todo")}
        className={textStyle}
      >
        Belum
      </button>

      <button
        onClick={() => setFilter("done")}
        className={textStyle}
      >
        Selesai
      </button>

    </div>

  );

}

export default Filter;