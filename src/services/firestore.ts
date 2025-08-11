
import { db } from '@/lib/firebase';
import { collection, doc, getDoc, getDocs } from 'firebase/firestore';
import type { UserProfile, Role } from '@/types';
import { rolesConfig, userRoleAssignments } from '@/config/roles';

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

    // For this prototype, we'll check our static assignment.
    // In a real app, this logic could be more complex (e.g., checking an invite, domain, etc.)
    const assignedRole = userRoleAssignments[uid];
    if (assignedRole) {
        userRoleIds = assignedRole;
    }

    if (userDoc.exists()) {
        const data = userDoc.data();
        userRoleIds = data.roleIds || userRoleIds;
    }
    
    // In a real app, you might create/update the document in Firestore here.
    // For now, we build the profile dynamically.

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
