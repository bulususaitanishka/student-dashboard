import React, { useMemo } from "react";
import { FiPlus, FiRefreshCw } from "react-icons/fi";
import { STORAGE_KEYS } from "../../constants/storageKeys";
import { faculty as seedFaculty } from "../../data/universityData";
import { useLocalStorageData } from "../../hooks/useLocalStorageData";
import DataTable from "../../tables/DataTable.jsx";
import { downloadCsv } from "../../utils/exportUtils.js";

function AdminFacultyPage() {
  const { records: faculty, resetRecords } = useLocalStorageData(
    STORAGE_KEYS.faculty,
    seedFaculty
  );

  const columns = useMemo(
    () => [
      {
        key: "name",
        header: "Faculty",
        sortable: true,
      },
      {
        key: "email",
        header: "Email",
        sortable: true,
      },
      {
        key: "department",
        header: "Department",
        sortable: true,
      },
      {
        key: "designation",
        header: "Designation",
        sortable: true,
      },
      {
        key: "courses",
        header: "Courses",
        sortable: true,
      },
      {
        key: "status",
        header: "Status",
        sortable: true,
        render: (value) => (
          <span className="statusBadge success">
            {value}
          </span>
        ),
      },
    ],
    []
  );

  function handleExport() {
    downloadCsv("university-faculty", faculty, columns);
  }

  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">Faculty Administration</span>
          <h1>Faculty</h1>
          <p>
            Manage teaching staff, departments, designations, course ownership,
            and faculty status from the ERP faculty registry.
          </p>
        </div>

        <div className="contentPageActions">
          <button className="secondaryButton" type="button" onClick={() => resetRecords(seedFaculty)}>
            <FiRefreshCw />
            Reset Demo Data
          </button>

          <button className="primaryButton" type="button">
            <FiPlus />
            Add Faculty
          </button>
        </div>
      </div>

      <DataTable
        title="Faculty Records"
        description="Search, sort, paginate, and export faculty records stored in Local Storage."
        columns={columns}
        rows={faculty}
        searchableKeys={["name", "email", "department", "designation", "status"]}
        pageSize={5}
        onExport={handleExport}
      />
    </section>
  );
}

export default AdminFacultyPage;