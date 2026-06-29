import React, { useMemo } from "react";
import { FiPlus, FiRefreshCw } from "react-icons/fi";
import { STORAGE_KEYS } from "../../constants/storageKeys";
import { departments as seedDepartments } from "../../data/universityData";
import { useLocalStorageData } from "../../hooks/useLocalStorageData";
import DataTable from "../../tables/DataTable.jsx";
import { downloadCsv } from "../../utils/exportUtils.js";

function AdminDepartmentsPage() {
  const { records: departments, resetRecords } = useLocalStorageData(
    STORAGE_KEYS.departments,
    seedDepartments
  );

  const columns = useMemo(
    () => [
      {
        key: "code",
        header: "Code",
        sortable: true,
      },
      {
        key: "name",
        header: "Department",
        sortable: true,
      },
      {
        key: "head",
        header: "Head",
        sortable: true,
      },
      {
        key: "students",
        header: "Students",
        sortable: true,
        render: (value) => Number(value).toLocaleString("en-IN"),
      },
      {
        key: "faculty",
        header: "Faculty",
        sortable: true,
      },
      {
        key: "courses",
        header: "Courses",
        sortable: true,
      },
    ],
    []
  );

  function handleExport() {
    downloadCsv("university-departments", departments, columns);
  }

  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">Academic Structure</span>
          <h1>Departments</h1>
          <p>
            Maintain department codes, academic heads, faculty strength, course
            ownership, and student distribution across the university.
          </p>
        </div>

        <div className="contentPageActions">
          <button className="secondaryButton" type="button" onClick={() => resetRecords(seedDepartments)}>
            <FiRefreshCw />
            Reset Demo Data
          </button>

          <button className="primaryButton" type="button">
            <FiPlus />
            Add Department
          </button>
        </div>
      </div>

      <DataTable
        title="Department Records"
        description="Search, sort, paginate, and export institutional department records."
        columns={columns}
        rows={departments}
        searchableKeys={["code", "name", "head"]}
        pageSize={5}
        onExport={handleExport}
      />
    </section>
  );
}

export default AdminDepartmentsPage;