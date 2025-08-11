
import { db } from '@/lib/firebase';
import { collection, doc, getDoc, getDocs, setDoc, writeBatch, query, orderBy, Timestamp } from 'firebase/firestore';
import type { UserProfile, Role, LogEntry, Activity } from '@/types';
import { rolesConfig } from '@/config/roles';
import { collaborationLog as staticCollaborationLog } from '@/data/collaboration-log';


/**
 * Fetches all roles from the Firestore 'roles' collection.
 * In a real app, you would fetch this from Firestore. For this prototype,
 * we will use the local rolesConfig.
 * @returns A map of Role objects indexed by their ID.
 */
const getRoles = async (): Promise<Map<string, Role>> => {
    // In a real application, this would fetch from Firestore:
    /*
    const rolesCollection = collection(db, 'roles');
    const rolesSnapshot = await getDocs(rolesCollection);
    const rolesMap = new Map<string, Role>();
    rolesSnapshot.forEach(doc => {
        rolesMap.set(doc.id, { id: doc.id, ...doc.data() } as Role);
    });
    return rolesMap;
    */

    // For this prototype, we use the local config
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
        // If user exists in DB, use their roles. Otherwise, they keep the default 'user' role.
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
        email: userDoc.exists() ? userDoc.data().email : 'N/A', // Assuming email is stored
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
        console.warn("Collaboration log is empty in Firestore.");
        return [];
    }
    
    const logEntries: LogEntry[] = snapshot.docs.map(doc => {
        const data = doc.data();
        // This ensures that even if prompt or activity.summary are simple strings (from older data),
        // it handles them gracefully.
        const prompt = typeof data.prompt === 'string' ? { sk: data.prompt } : data.prompt;
        const activities = (data.activities || []).map((activity: any) => ({
            ...activity,
            summary: typeof activity.summary === 'string' ? { sk: activity.summary } : activity.summary,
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
 * Migrates the static collaboration log from the local file to Firestore.
 * This is a one-time operation.
 */
export const migrateCollaborationLogToFirestore = async () => {
  const batch = writeBatch(db);
  const logCollection = collection(db, 'collaboration-log');

  staticCollaborationLog.forEach(entry => {
    const docRef = doc(logCollection, `v${entry.version}`);
    
    const activitiesWithI18n = entry.activities.map(activity => ({
      ...activity,
      summary: typeof activity.summary === 'string' ? { sk: activity.summary } : activity.summary,
    }));

    const promptWithI18n = typeof entry.prompt === 'string' ? { sk: entry.prompt } : entry.prompt;

    const dataToSet = {
      prompt: promptWithI18n,
      activities: activitiesWithI18n,
      promptTimestamp: new Date(entry.promptTimestamp),
      version: entry.version,
      versionTimestamp: new Date(entry.versionTimestamp)
    };
    
    batch.set(docRef, dataToSet);
  });

  await batch.commit();
  console.log('Collaboration log migration completed successfully.');
};

    