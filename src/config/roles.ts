
import { Role } from '@/types';

/**
 * Defines all available roles and their associated permissions in the application.
 * This configuration acts as a single source of truth for the RBAC system.
 * In a real application, this data would likely be managed in a dedicated UI
 * and stored in the Firestore 'roles' collection.
 */
export const rolesConfig: Role[] = [
  {
    id: 'admin',
    name: 'roles.admin.name',
    permissions: [
      'view_dashboard',
      'view_ai_development_overview',
      // 'manage_users',
      // 'manage_roles',
      // 'manage_billing',
    ],
  },
  {
    id: 'user',
    name: 'roles.user.name',
    permissions: [
      'view_dashboard',
      // 'manage_own_chatbots',
    ],
  },
];

/**
 * Defines static role assignments for specific user UIDs.
 * This is useful for bootstrapping initial administrative users.
 * In a real-world scenario, user roles would be managed dynamically
 * via an admin panel rather than being hardcoded.
 * 
 * The key is the user's Firebase Auth UID, and the value is an array of role IDs.
 */
export const userRoleAssignments: { [uid: string]: string[] } = {
  // UID for boris.rybar@spokojne.sk 
  // This needs to be manually obtained from Firebase Authentication
  // and placed here to grant admin rights.
  // "REPLACE_WITH_BORIS_RYBAR_UID": ['admin'],
};

/**
 * Defines all available permissions in the system.
 * This is used for consistency and can be used to build a UI for managing roles.
 */
export const permissionsConfig = [
    {
        id: 'view_dashboard',
        name: 'permissions.view_dashboard.name',
        description: 'permissions.view_dashboard.description'
    },
    {
        id: 'view_ai_development_overview',
        name: 'permissions.view_ai_development_overview.name',
        description: 'permissions.view_ai_development_overview.description'
    }
]
