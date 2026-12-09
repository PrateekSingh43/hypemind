import React, { createContext, useEffect, useState } from "react"
import { WorkspaceSummary } from "../types/workspace"
import { useWorkspace } from "../hooks/useWorksapce"




type workspaceContextType = {
	workspaces: WorkspaceSummary[]
	activeWorkspace: WorkspaceSummary | null
	activeWorkspaceId: string | null
	isSelectionInitialized: boolean
	switchWorkspace: (workspaceId: string) => void
}

export const WorkspaceContext = createContext<workspaceContextType>({
	workspaces: [],
	activeWorkspace: null,
	activeWorkspaceId: null,
	isSelectionInitialized: false,
	switchWorkspace: () => { },
})




export function WorkspaceProvider({ children }: { children: React.ReactNode }) {

	const { data: workspaces = [] } = useWorkspace();

	/* here data will have all the workspaces list like this :data[{
	 workspace 1 related data 
	 id:string;
    name: string;
    slug: string;
    role: string;
    memberCount: number;
    createdAt: string;
    joinedAt: string;
	 

} , 
 { workspace 2 related data 
  same like workspace1 }
 
]

	 */


	const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(null);
	// normal activeWorkspaceId state  value , 


	useEffect(() => {
		if (!workspaces.length) {
			setActiveWorkspaceId(null);
			return;
		}

		// question :!worksapce.length  meaning it does not have anythign then set the activeWorkspaceid to null and return and nothing will 
		// happen after it. i think that what is happing else add the value of the activeWorkspaceId to the saved name variable so at the end we will have
		// saved = id value be like  this 73e94ff7-45db-4f9f-bd20-e751e221baa3.

		const saved = localStorage.getItem("activeWorkspaceId");

		// or use the fallback 
		const fallbackFromServer = null; // for now null as we need to figure it out how to use it auth/me properly for this one and how it will actually work it out as it has earilerst  join workpsace as default which lead 
		/* this problem that it is not when the app boots, the backend may return a default workspace ID
	it is not necessarily “the last workspace the user selected” */


		const next =
			(saved && workspaces.some(w => w.id === saved) && saved) ||
			fallbackFromServer ||
			workspaces[0].id;
                    /* so next has this first we are checking that if saved exits if yes then add that value to the next if not and its null then we do this that worksapces the data we got 
		
		check wheather the w.id meaning workspaceId is similar to the 
		
		*/

		// fully copied does not konw a single thing wat is workspace here what it represent and what not how it came from here and all the other stuff 
		// .the use of some and why and all the comparison and allt he other stuff as well like why do workspace[0].id


		setActiveWorkspaceId(next);
		localStorage.setItem("activeWorkspaceId", next);
	}, [workspaces])

	const activeWorkspace =
		workspaces.find((workspace: WorkspaceSummary) => workspace.id === activeWorkspaceId) ?? null;

	const switchWorkspace = (workspaceId: string) => {
		setActiveWorkspaceId(workspaceId);
		localStorage.setItem("activeWorkspaceId", workspaceId);
	};

	return (
		<WorkspaceContext.Provider
			value={{ activeWorkspaceId, activeWorkspace, switchWorkspace, workspaces, isSelectionInitialized: false }}
		>
			{children}
		</WorkspaceContext.Provider>
	);


}