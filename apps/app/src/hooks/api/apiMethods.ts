import { NewRole, Role } from "@/shared/schema";
import { DbPaginatedResult, DbResult } from "@/shared/types/shared";




export const apiMethods = {
  // GET /roles
  getRoles: {
    method: 'GET' as const,
    url: () => '/api/admin/rest/schema/roles',
    response: {} as DbPaginatedResult<Role>,
    pathParams: undefined as undefined,
    body: undefined as undefined,
  },

  // GET /roles/:id
  getRole: {
    method: 'GET' as const,
    url: (params: { id: number }) => `/api/admin/rest/schema/roles/${params.id}`,
    response: {} as DbResult<Role>,
    pathParams: {} as { id: number },
    body: undefined as undefined,
  },

  // POST /roles
  newRole: {
    method: 'POST' as const,
    url: () => '/api/roles',
    response: {} as DbResult<Role>,
    pathParams: undefined as undefined,
    body: {} as Partial<NewRole>,
  },

  // PUT /roles/:id
  updateRole: {
    method: 'PUT' as const,
    url: (params: { id: number }) => `/api/admin/rest/schema/roles/${params.id}`,
    response: {} as DbResult<Role>,
    pathParams: {} as { id: number },
    body: {} as Partial<Role>,
  },

  // DELETE /roles/:id
  deleteRole: {
    method: 'DELETE' as const,
    url: (params: { id: number }) => `/api/admin/rest/schema/roles/${params.id}`,
    response: {} as { success: true },
    pathParams: {} as { id: number },
    body: undefined as undefined,
  },
} as const;
