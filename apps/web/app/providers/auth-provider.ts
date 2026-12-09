// C:\Users\prate\hypemind\apps\web\app\providers\auth-provider.ts

"use client";

import {
  storeWorkspaceId as persistWorkspaceId,
  getWorkspaceId,
  clearWorkspaceId,
  subscribeToWorkspaceChange,
} from "../../lib/api";

export function storeWorkspaceId(workspaceId: string) {
  persistWorkspaceId(workspaceId);
}

export { getWorkspaceId, clearWorkspaceId, subscribeToWorkspaceChange };
