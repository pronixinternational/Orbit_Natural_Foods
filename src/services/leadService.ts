import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';

export type VisitorRole =
  | 'Importer / Distributor'
  | 'Food Manufacturer (B2B)'
  | 'Retail / Private Label'
  | 'Broker / Sourcing Agent'
  | 'Individual / Tasting';

export type VisitorStatus = 'new' | 'reviewed' | 'converted';

export interface VisitorRecord {
  visitorId: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  buyerRole: VisitorRole;
  interestedProduct: string;
  language: string;
  landingPath: string;
  status: VisitorStatus;
  createdAt?: Timestamp | null;
}

export type LeadSource =
  | 'quote-modal'
  | 'calculator'
  | 'village-shop'
  | 'direct-contact';

export type LeadBuyerType =
  | 'Importer / Distributor'
  | 'Food Manufacturer (B2B)'
  | 'Retail / Private Label'
  | 'General Inquiry';

export type LeadStatus = 'new' | 'contacted' | 'quoted' | 'closed';

export interface LeadRecord {
  leadId: string;
  source: LeadSource;
  buyerType: LeadBuyerType;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  category: string;
  variant: string;
  hsCode: string;
  volume: string;
  notes: string;
  status: LeadStatus;
  adminNotes: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

const cleanStr = (val: string | undefined, maxLen: number): string =>
  (val ?? '').trim().slice(0, maxLen);

const makeSafeId = (prefix: string): string => {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '_');
};

export async function registerVisitorCheckIn(input: {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  buyerRole: VisitorRole;
  interestedProduct: string;
  language: string;
  landingPath: string;
}): Promise<string> {
  const visitorId = makeSafeId('vis');
  const fullName = cleanStr(input.fullName, 100);
  const email = cleanStr(input.email, 160);
  const country = cleanStr(input.country, 80);

  if (fullName.length < 2 || email.length < 3 || country.length < 2) {
    throw new Error('Please enter your name, valid email, and country.');
  }

  const payload = {
    visitorId,
    fullName,
    email,
    phone: cleanStr(input.phone, 40),
    company: cleanStr(input.company, 140),
    country,
    buyerRole: input.buyerRole,
    interestedProduct: cleanStr(input.interestedProduct, 100) || 'All Products',
    language: cleanStr(input.language, 10) || 'EN',
    landingPath: cleanStr(input.landingPath, 140) || '#/',
    status: 'new' as const,
    createdAt: serverTimestamp(),
  };

  const path = `visitors/${visitorId}`;
  try {
    await setDoc(doc(db, 'visitors', visitorId), payload);
    return visitorId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitCommercialLead(input: {
  source: LeadSource;
  buyerType: LeadBuyerType;
  companyName: string;
  contactName: string;
  email: string;
  phone?: string;
  country: string;
  category: string;
  variant: string;
  hsCode?: string;
  volume: string;
  notes?: string;
}): Promise<string> {
  const leadId = makeSafeId('orb');
  const companyName = cleanStr(input.companyName, 140) || 'Independent Buyer';
  const contactName = cleanStr(input.contactName, 100);
  const email = cleanStr(input.email, 160);
  const country = cleanStr(input.country, 100);

  if (contactName.length < 2 || email.length < 3 || country.length < 2) {
    throw new Error('Please provide your name, email, and destination country.');
  }

  const payload = {
    leadId,
    source: input.source,
    buyerType: input.buyerType,
    companyName,
    contactName,
    email,
    phone: cleanStr(input.phone, 40),
    country,
    category: cleanStr(input.category, 80),
    variant: cleanStr(input.variant, 100),
    hsCode: cleanStr(input.hsCode, 32),
    volume: cleanStr(input.volume, 100) || 'Inquiry',
    notes: cleanStr(input.notes, 1200),
    status: 'new' as const,
    adminNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const path = `leads/${leadId}`;
  try {
    await setDoc(doc(db, 'leads', leadId), payload);
    return leadId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeLeaderVisitors(
  onData: (rows: VisitorRecord[]) => void,
  onErr: (err: unknown) => void
): () => void {
  const q = query(collection(db, 'visitors'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => d.data() as VisitorRecord));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'visitors');
      } catch (e) {
        onErr(e);
      }
    }
  );
}

export function subscribeLeaderLeads(
  onData: (rows: LeadRecord[]) => void,
  onErr: (err: unknown) => void
): () => void {
  const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => d.data() as LeadRecord));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'leads');
      } catch (e) {
        onErr(e);
      }
    }
  );
}

export async function updateVisitorStatus(
  visitorId: string,
  status: VisitorStatus
): Promise<void> {
  const path = `visitors/${visitorId}`;
  try {
    await updateDoc(doc(db, 'visitors', visitorId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateLeadRecord(
  leadId: string,
  updates: { status: LeadStatus; adminNotes: string }
): Promise<void> {
  const path = `leads/${leadId}`;
  try {
    await updateDoc(doc(db, 'leads', leadId), {
      status: updates.status,
      adminNotes: cleanStr(updates.adminNotes, 1200),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteVisitorRecord(visitorId: string): Promise<void> {
  const path = `visitors/${visitorId}`;
  try {
    await deleteDoc(doc(db, 'visitors', visitorId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteLeadRecord(leadId: string): Promise<void> {
  const path = `leads/${leadId}`;
  try {
    await deleteDoc(doc(db, 'leads', leadId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
