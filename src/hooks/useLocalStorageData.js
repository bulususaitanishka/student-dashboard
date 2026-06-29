import { useCallback, useMemo, useState } from "react";
import { getFromStorage, saveToStorage } from "../services/localStorageService";

export function useLocalStorageData(storageKey, fallbackValue = []) {
  const [records, setRecords] = useState(() => getFromStorage(storageKey, fallbackValue));

  const saveRecords = useCallback(
    (nextRecords) => {
      setRecords(nextRecords);
      saveToStorage(storageKey, nextRecords);
    },
    [storageKey]
  );

  const addRecord = useCallback(
    (record) => {
      const nextRecords = [record, ...records];
      saveRecords(nextRecords);
    },
    [records, saveRecords]
  );

  const updateRecord = useCallback(
    (recordId, updates) => {
      const nextRecords = records.map((record) =>
        record.id === recordId ? { ...record, ...updates } : record
      );

      saveRecords(nextRecords);
    },
    [records, saveRecords]
  );

  const deleteRecord = useCallback(
    (recordId) => {
      const nextRecords = records.filter((record) => record.id !== recordId);
      saveRecords(nextRecords);
    },
    [records, saveRecords]
  );

  const bulkDeleteRecords = useCallback(
    (recordIds) => {
      const selectedIds = new Set(recordIds);
      const nextRecords = records.filter((record) => !selectedIds.has(record.id));

      saveRecords(nextRecords);
    },
    [records, saveRecords]
  );

  const resetRecords = useCallback(
    (nextRecords = fallbackValue) => {
      saveRecords(nextRecords);
    },
    [fallbackValue, saveRecords]
  );

  const value = useMemo(
    () => ({
      records,
      setRecords: saveRecords,
      addRecord,
      updateRecord,
      deleteRecord,
      bulkDeleteRecords,
      resetRecords,
    }),
    [addRecord, bulkDeleteRecords, deleteRecord, records, resetRecords, saveRecords, updateRecord]
  );

  return value;
}