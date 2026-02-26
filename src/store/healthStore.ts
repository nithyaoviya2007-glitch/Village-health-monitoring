import { create } from 'zustand';
import { VillageHealthData } from '@/lib/riskAssessment';

interface HealthStore {
  records: VillageHealthData[];
  addRecord: (record: VillageHealthData) => void;
  dismissedAlerts: Set<string>;
  dismissAlert: (id: string) => void;
}

const loadRecords = (): VillageHealthData[] => {
  try {
    const data = localStorage.getItem('health-records');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveRecords = (records: VillageHealthData[]) => {
  localStorage.setItem('health-records', JSON.stringify(records));
};

export const useHealthStore = create<HealthStore>((set) => ({
  records: loadRecords(),
  addRecord: (record) =>
    set((state) => {
      const updated = [record, ...state.records];
      saveRecords(updated);
      return { records: updated };
    }),
  dismissedAlerts: new Set<string>(),
  dismissAlert: (id) =>
    set((state) => {
      const updated = new Set(state.dismissedAlerts);
      updated.add(id);
      return { dismissedAlerts: updated };
    }),
}));
