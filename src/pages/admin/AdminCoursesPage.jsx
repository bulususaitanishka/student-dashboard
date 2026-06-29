import React, { useMemo } from "react";
import { FiPlus, FiRefreshCw } from "react-icons/fi";
import { STORAGE_KEYS } from "../../constants/storageKeys";
import { courses as seedCourses } from "../../data/universityData";
import { useLocalStorageData } from "../../hooks/useLocalStorageData";
import DataTable from "../../tables/DataTable.jsx";
import { downloadCsv } from "../../utils/exportUtils.js";

function AdminCoursesPage() {
  const { records: courses, resetRecords } = useLocalStorageData(
    STORAGE_KEYS.courses,
    seedCourses
  );

  const columns = useMemo(
    () => [
      {
        key: "code",
        header: "Code",
        sortable: true,
      },
      {
        key: "title",
        header: "Course",
        sortable: true,
      },
      {
        key: "department",
        header: "Department",
        sortable: true,
      },
      {
        key: "credits",
        header: "Credits",
        sortable: true,
      },
      {
        key: "enrolled",
        header: "Enrolled",
        sortable: true,
      },
      {
        key: "completion",
        header: "Completion",
        sortable: true,
        render: (value) => `${value}%`,
      },
    ],
    []
  );

  function handleExport() {
    downloadCsv("university-courses", courses, columns);
  }

  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">Academic Catalogue</span>
          <h1>Courses</h1>
          <p>
            Manage course codes, credit structure, enrollment strength,
            department mapping, and completion progress.
          </p>
        </div>

        <div className="contentPageActions">
          <button className="secondaryButton" type="button" onClick={() => resetRecords(seedCourses)}>
            <FiRefreshCw />
            Reset Demo Data
          </button>

          <button className="primaryButton" type="button">
            <FiPlus />
            Add Course
          </button>
        </div>
      </div>

      <DataTable
        title="Course Records"
        description="Search, sort, paginate, and export university course catalogue records."
        columns={columns}
        rows={courses}
        searchableKeys={["code", "title", "department"]}
        pageSize={5}
        onExport={handleExport}
      />
    </section>
  );
}

export default AdminCoursesPage;