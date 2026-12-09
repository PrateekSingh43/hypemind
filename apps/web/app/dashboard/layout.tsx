//C:\Users\prate\hypemind\apps\web\app\dashboard\layout.tsx

import { Suspense } from "react";
import { ResizableLayoutWrapper } from "../../components/dashboard/resizable-layout-wrapper";
import {  WorkspaceProvider } from "@/features/workspace/components/workspaceContext";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
	return (
		<Suspense fallback={<div className="flex h-screen w-full bg-background" />}>
			<WorkspaceProvider>

			
			<ResizableLayoutWrapper>
				{children}
			</ResizableLayoutWrapper>
			</WorkspaceProvider>
		</Suspense>
	);
}
