import React, { memo, useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiDownload, FiSearch } from "react-icons/fi";

function getCellValue(row, accessor) {
  if (typeof accessor === "function") {
    return accessor(row);
  }

  return row[accessor];
}

function DataTable({
  title,
  description,
  columns,
  rows,
  searchableKeys = [],
  pageSize = 5,
  onExport,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: columns[0]?.key,
    direction: "asc",
  });
  const [currentPage, setCurrentPage] = useState(1);

  const filteredRows = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    if (!normalizedSearchTerm) {
      return rows;
    }

    return rows.filter((row) =>
      searchableKeys.some((key) =>
        String(row[key] ?? "")
          .toLowerCase()
          .includes(normalizedSearchTerm)
      )
    );
  }, [rows, searchTerm, searchableKeys]);

  const sortedRows = useMemo(() => {
    if (!sortConfig.key) {
      return filteredRows;
    }

    const column = columns.find((item) => item.key === sortConfig.key);

    if (!column?.sortable) {
      return filteredRows;
    }

    return [...filteredRows].sort((firstRow, secondRow) => {
      const firstValue = getCellValue(firstRow, column.accessor ?? column.key);
      const secondValue = getCellValue(secondRow, column.accessor ?? column.key);

      return String(firstValue).localeCompare(String(secondValue), undefined, {
        numeric: true,
        sensitivity: "base",
      }) * (sortConfig.direction === "asc" ? 1 : -1);
    });
  }, [columns, filteredRows, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));

  const paginatedRows = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedRows.slice(startIndex, startIndex + pageSize);
  }, [currentPage, pageSize, sortedRows]);

  function handleSort(column) {
    if (!column.sortable) {
      return;
    }

    setSortConfig((currentConfig) => {
      if (currentConfig.key === column.key) {
        return {
          key: column.key,
          direction: currentConfig.direction === "asc" ? "desc" : "asc",
        };
      }

      return {
        key: column.key,
        direction: "asc",
      };
    });
  }

  function handleSearchChange(event) {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }

  return (
    <section className="dataTableShell">
      <div className="dataTableHeader">
        <div>
          <span className="eyebrow">Records</span>
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>

        <button className="secondaryButton" type="button" onClick={onExport}>
          <FiDownload />
          Export CSV
        </button>
      </div>

      <div className="tableToolbar">
        <div className="tableSearch">
          <FiSearch />
          <input
            type="search"
            value={searchTerm}
            placeholder="Search records..."
            onChange={handleSearchChange}
          />
        </div>

        <span className="tableCount">
          {filteredRows.length} records
        </span>
      </div>

      <div className="tableScrollArea">
        <table className="enterpriseTable">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>
                  <button
                    type="button"
                    disabled={!column.sortable}
                    onClick={() => handleSort(column)}
                  >
                    {column.header}
                    {sortConfig.key === column.key ? (
                      <span>{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                    ) : null}
                  </button>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {paginatedRows.length > 0 ? (
              paginatedRows.map((row) => (
                <tr key={row.id}>
                  {columns.map((column) => {
                    const value = getCellValue(row, column.accessor ?? column.key);

                    return (
                      <td key={column.key}>
                        {column.render ? column.render(value, row) : value}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length}>
                  <div className="emptyTableState">
                    <strong>No records found</strong>
                    <span>Try changing your search query.</span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="tablePagination">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
        >
          <FiChevronLeft />
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
        >
          Next
          <FiChevronRight />
        </button>
      </div>
    </section>
  );
}

export default memo(DataTable);