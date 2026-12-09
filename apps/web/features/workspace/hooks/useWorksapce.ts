import { useQuery } from "@tanstack/react-query"

import { workspaceKeys } from "../workspace-keys"
import { listWorksapces } from "../api/listWorkspaces"



export function useWorkspace() {
	

	return useQuery({
		queryKey: workspaceKeys.list(),
		queryFn: listWorksapces,

		staleTime: 30_000,
		gcTime: 60_000,
		throwOnError: true // Throws to nearest Error Boundary 
		/* when we will have the right full end to end error handling it will go there as it will throw to the nearest error boundary. 
		 or we have to use this one :
const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      // Handle global errors
    }
  })
});   



		*/
	});


}