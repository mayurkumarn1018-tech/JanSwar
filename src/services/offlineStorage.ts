import { createEmptyLocation } from '../data/karnatakaDemoLocations';
import type {
  AdministrativeOverlay,
  ComplaintDraft,
  LocalQueueItem,
} from '../types/complaint';

const DB_NAME = 'janswar-citizen-db';
const DB_VERSION = 2;
const DRAFTS_STORE = 'drafts';
const OUTBOX_STORE = 'outbox';
const ADMIN_UPDATES_STORE = 'administrative_updates';
const ACTIVE_DRAFT_KEY = 'active-citizen-draft';

export function generateClientSubmissionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `client-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createEmptyDraft(): ComplaintDraft {
  return {
    clientSubmissionId: generateClientSubmissionId(),
    categoryId: null,
    photos: [],
    location: createEmptyLocation(),
    textDescription: '',
    voiceNote: null,
    mediaConsent: false,
    updatedAt: new Date().toISOString(),
  };
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('INDEXEDDB_UNAVAILABLE'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(DRAFTS_STORE)) {
        db.createObjectStore(DRAFTS_STORE);
      }
      if (!db.objectStoreNames.contains(OUTBOX_STORE)) {
        db.createObjectStore(OUTBOX_STORE, { keyPath: 'clientSubmissionId' });
      }
      if (!db.objectStoreNames.contains(ADMIN_UPDATES_STORE)) {
        db.createObjectStore(ADMIN_UPDATES_STORE, { keyPath: 'complaintId' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('INDEXEDDB_OPEN_FAILED'));
  });
}

export async function saveActiveDraft(draft: ComplaintDraft): Promise<boolean> {
  try {
    const db = await openDatabase();
    return await new Promise<boolean>((resolve) => {
      const tx = db.transaction(DRAFTS_STORE, 'readwrite');
      const store = tx.objectStore(DRAFTS_STORE);
      store.put({ ...draft, updatedAt: new Date().toISOString() }, ACTIVE_DRAFT_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    });
  } catch {
    return false;
  }
}

export async function loadActiveDraft(): Promise<ComplaintDraft | null> {
  try {
    const db = await openDatabase();
    return await new Promise<ComplaintDraft | null>((resolve) => {
      const tx = db.transaction(DRAFTS_STORE, 'readonly');
      const store = tx.objectStore(DRAFTS_STORE);
      const req = store.get(ACTIVE_DRAFT_KEY);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as ComplaintDraft | undefined) ?? null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    });
  } catch {
    return null;
  }
}

export async function clearActiveDraft(): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(DRAFTS_STORE, 'readwrite');
      tx.objectStore(DRAFTS_STORE).delete(ACTIVE_DRAFT_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // Ignore storage cleanup error
  }
}

export async function getOutboxItems(): Promise<LocalQueueItem[]> {
  try {
    const db = await openDatabase();
    return await new Promise<LocalQueueItem[]>((resolve) => {
      const tx = db.transaction(OUTBOX_STORE, 'readonly');
      const req = tx.objectStore(OUTBOX_STORE).getAll();
      req.onsuccess = () => {
        db.close();
        const items = (req.result as LocalQueueItem[] | undefined) ?? [];
        items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        resolve(items);
      };
      req.onerror = () => {
        db.close();
        resolve([]);
      };
    });
  } catch {
    return [];
  }
}

export async function getOutboxItemByClientId(
  clientSubmissionId: string
): Promise<LocalQueueItem | null> {
  try {
    const db = await openDatabase();
    return await new Promise<LocalQueueItem | null>((resolve) => {
      const tx = db.transaction(OUTBOX_STORE, 'readonly');
      const req = tx.objectStore(OUTBOX_STORE).get(clientSubmissionId);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as LocalQueueItem | undefined) ?? null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    });
  } catch {
    return null;
  }
}

export async function upsertOutboxItem(item: LocalQueueItem): Promise<boolean> {
  try {
    const db = await openDatabase();
    return await new Promise<boolean>((resolve) => {
      const tx = db.transaction(OUTBOX_STORE, 'readwrite');
      tx.objectStore(OUTBOX_STORE).put(item);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    });
  } catch {
    return false;
  }
}

export async function getAllAdministrativeOverlays(): Promise<AdministrativeOverlay[]> {
  try {
    const db = await openDatabase();
    return await new Promise<AdministrativeOverlay[]>((resolve) => {
      const tx = db.transaction(ADMIN_UPDATES_STORE, 'readonly');
      const req = tx.objectStore(ADMIN_UPDATES_STORE).getAll();
      req.onsuccess = () => {
        db.close();
        resolve((req.result as AdministrativeOverlay[] | undefined) ?? []);
      };
      req.onerror = () => {
        db.close();
        resolve([]);
      };
    });
  } catch {
    return [];
  }
}

export async function getAdministrativeOverlayById(
  complaintId: string
): Promise<AdministrativeOverlay | null> {
  try {
    const db = await openDatabase();
    return await new Promise<AdministrativeOverlay | null>((resolve) => {
      const tx = db.transaction(ADMIN_UPDATES_STORE, 'readonly');
      const req = tx.objectStore(ADMIN_UPDATES_STORE).get(complaintId);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as AdministrativeOverlay | undefined) ?? null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    });
  } catch {
    return null;
  }
}

export async function saveAdministrativeOverlay(
  overlay: AdministrativeOverlay
): Promise<boolean> {
  try {
    const db = await openDatabase();
    return await new Promise<boolean>((resolve) => {
      const tx = db.transaction(ADMIN_UPDATES_STORE, 'readwrite');
      tx.objectStore(ADMIN_UPDATES_STORE).put(overlay);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    });
  } catch {
    return false;
  }
}
