import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "6918af89e3b10663d1da29d6", 
  requiresAuth: true // Ensure authentication is required for all operations
});
