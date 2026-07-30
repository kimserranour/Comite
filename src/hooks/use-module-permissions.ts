/**
 * Permission stub for the standalone demo.
 *
 * The original app resolves per-module permissions from the authenticated
 * user's role. This project is frontend-only with no auth, so every module
 * grants full access and the UI renders all actions.
 */
export function useModulePermissions(_moduleId?: number) {
  return { canRead: true, canWrite: true, canDelete: true };
}
