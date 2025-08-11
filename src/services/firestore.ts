
import { db } from '@/lib/firebase';
import { collection, doc, getDoc, getDocs, setDoc, writeBatch, query, orderBy, Timestamp } from 'firebase/firestore';
import type { UserProfile, Role, LogEntry, Activity, CollaborationSummary } from '@/types';
import { rolesConfig } from '@/config/roles';


/**
 * Fetches all roles from the Firestore 'roles' collection.
 * In a real app, you would fetch this from Firestore. For this prototype,
 * we will use the local rolesConfig.
 * @returns A map of Role objects indexed by their ID.
 */
const getRoles = async (): Promise<Map<string, Role>> => {
    const rolesMap = new Map<string, Role>();
    rolesConfig.forEach(role => {
        rolesMap.set(role.id, role);
    })
    return rolesMap;
};

/**
 * Fetches a user's profile from Firestore. If it doesn't exist,
 * it creates a default profile based on assignments in rolesConfig.
 * @param uid The user's unique ID from Firebase Auth.
 * @returns The user's profile.
 */
export const getUserProfile = async (uid: string): Promise<UserProfile> => {
    const userDocRef = doc(db, 'users', uid);
    const userDoc = await getDoc(userDocRef);

    let userRoleIds: string[] = ['user']; // Default role

    if (userDoc.exists()) {
        const data = userDoc.data();
        if (data.roleIds && Array.isArray(data.roleIds) && data.roleIds.length > 0) {
            userRoleIds = data.roleIds;
        }
    }
    
    const allRoles = await getRoles();
    const userPermissions = new Set<string>();

    userRoleIds.forEach(roleId => {
        const role = allRoles.get(roleId);
        if (role) {
            role.permissions.forEach(permission => {
                userPermissions.add(permission);
            });
        }
    });

    const profile: UserProfile = {
        uid: uid,
        email: userDoc.exists() ? userDoc.data().email : 'N/A',
        roleIds: userRoleIds,
        permissions: Array.from(userPermissions),
    };

    return profile;
};

/**
 * Fetches the collaboration log from Firestore.
 * @returns A promise that resolves to an array of LogEntry objects.
 */
export const getCollaborationLog = async (): Promise<LogEntry[]> => {
    const logCollection = collection(db, 'collaboration-log');
    const q = query(logCollection, orderBy('version', 'desc'));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
        return [];
    }
    
    const logEntries: LogEntry[] = snapshot.docs.map(doc => {
        const data = doc.data();
        const prompt = data.prompt || { sk: '' };
        const activities = (data.activities || []).map((activity: any) => ({
            ...activity,
            summary: activity.summary || { sk: '' },
        }));

        return {
            id: doc.id,
            prompt: prompt,
            activities: activities,
            promptTimestamp: (data.promptTimestamp as Timestamp).toDate().toISOString(),
            version: data.version,
            versionTimestamp: (data.versionTimestamp as Timestamp).toDate().toISOString(),
        } as LogEntry;
    });

    return logEntries;
};

/**
 * Fetches aggregated daily collaboration summaries from Firestore.
 * @returns A promise that resolves to an array of CollaborationSummary objects.
 */
export const getCollaborationSummaries = async (): Promise<CollaborationSummary[]> => {
  const summariesCollection = collection(db, 'collaboration-summaries');
  const q = query(summariesCollection, orderBy('date', 'asc'));
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    console.warn("Collaboration summaries are empty in Firestore.");
    return [];
  }

  const summaries: CollaborationSummary[] = snapshot.docs.map(doc => {
    return doc.data() as CollaborationSummary;
  });

  return summaries;
};
