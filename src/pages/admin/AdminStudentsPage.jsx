import React, { useMemo } from "react";
import { FiPlus, FiRefreshCw } from "react-icons/fi";
import { STORAGE_KEYS } from "../../constants/storageKeys";
import { students as seedStudents } from "../../data/universityData";
import { useLocalStorageData } from "../../hooks/useLocalStorageData";
import DataTable from "../../tables/DataTable.jsx";
import { downloadCsv } from "../../utils/exportUtils.js";

function getStatusClass(status) {
  if (status === "Active") {
    return "success";
  }

  if (status === "Suspended") {
    return "danger";
  }

  return "warning";
}

function AdminStudentsPage() {
  const { records: students, resetRecords } = useLocalStorageData(
    STORAGE_KEYS.students,
    seedStudents
  );

  const columns = useMemo(
    () => [
      {
        key: "rollNumber",
        header: "Roll No",
        sortable: true,
      },
      {
        key: "name",
        header: "Student",
        sortable: true,
      },
      {
        key: "department",
        header: "Department",
        sortable: true,
      },
      {
        key: "semester",
        header: "Semester",
        sortable: true,
        render: (value) => `Semester ${value}`,
      },
      {
        key: "attendance",
        header: "Attendance",
        sortable: true,
        render: (value) => `${value}%`,
      },
      {
        key: "cgpa",
        header: "CGPA",
        sortable: true,
      },
      {
        key: "feesDue",
        header: "Fees Due",
        sortable: true,
        render: (value) => `₹${Number(value).toLocaleString("en-IN")}`,
      },
      {
        key: "status",
        header: "Status",
        sortable: true,
        render: (value) => (
          <span className={`statusBadge ${getStatusClass(value)}`}>
            {value}
          </span>
        ),
      },
    ],
    []
  );

  function handleExport() {
    downloadCsv("university-students", students, columns);
  }

  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">Student Administration</span>
          <h1>Students</h1>
          <p>
            Manage student records, academic status, attendance health, CGPA,
            and fee visibility from the ERP data layer.
          </p>
        </div>

        <div className="contentPageActions">
          <button className="secondaryButton" type="button" onClick={() => resetRecords(seedStudents)}>
            <FiRefreshCw />
            Reset Demo Data
          </button>

          <button className="primaryButton" type="button">
            <FiPlus />
            Add Student
          </button>
        </div>
      </div>

      <DataTable
        title="Student Records"
        description="Search, sort, paginate, and export university student records stored in Local Storage."
        columns={columns}
        rows={students}
        searchableKeys={["rollNumber", "name", "email", "department", "status"]}
        pageSize={5}
        onExport={handleExport}
      />
    </section>
  );
}

export default AdminStudentsPage;