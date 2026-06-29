import { STORAGE_KEYS } from "../constants/storageKeys";
import {
  courses,
  departments,
  faculty,
  recentActivities,
  students,
} from "../data/universityData";
import { getFromStorage, saveToStorage } from "./localStorageService";

const SEED_FLAG_KEY = "university-erp-seed-complete";

export function initializeUniversityData() {
  const isAlreadySeeded = getFromStorage(SEED_FLAG_KEY, false);

  if (isAlreadySeeded) {
    return;
  }

  saveToStorage(STORAGE_KEYS.students, students);
  saveToStorage(STORAGE_KEYS.faculty, faculty);
  saveToStorage(STORAGE_KEYS.departments, departments);
  saveToStorage(STORAGE_KEYS.courses, courses);
  saveToStorage(STORAGE_KEYS.notifications, recentActivities);
  saveToStorage(SEED_FLAG_KEY, true);
}

export function resetUniversityData() {
  saveToStorage(STORAGE_KEYS.students, students);
  saveToStorage(STORAGE_KEYS.faculty, faculty);
  saveToStorage(STORAGE_KEYS.departments, departments);
  saveToStorage(STORAGE_KEYS.courses, courses);
  saveToStorage(STORAGE_KEYS.notifications, recentActivities);
  saveToStorage(SEED_FLAG_KEY, true);
}