
import { db } from '@/lib/firebase';
import { collection, doc, getDoc, getDocs, setDoc, writeBatch } from 'firebase/firestore';
import type { UserProfile, Role } from '@/types';
import { rolesConfig, userRoleAssignments } from '@/config/roles';
import type { User } from 'firebase/auth';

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
 * Initializes the 'admin' role and assigns it to the specified user.
 * This is an idempotent operation; it will not overwrite existing data unnecessarily.
 * @param user The Firebase Auth user object for the user to be made an admin.
 */
export const initializeAdminUser = async (user: User) => {
    const batch = writeBatch(db);

    // 1. Create the 'admin' role if it doesn't exist
    const adminRoleConfig = rolesConfig.find(r => r.id === 'admin');
    if (adminRoleConfig) {
        const roleRef = doc(db, 'roles', 'admin');
        // We only set the role, no need to check for existence first as setDoc handles it.
        batch.set(roleRef, { 
            name: adminRoleConfig.name, 
            permissions: adminRoleConfig.permissions 
        });
    }

    // 2. Assign the 'admin' role to the current user
    const userRef = doc(db, 'users', user.uid);
    batch.set(userRef, {
        email: user.email,
        roleIds: ['admin']
    }, { merge: true }); // Use merge to not overwrite other user data

    // Commit the batch
    await batch.commit();
};
