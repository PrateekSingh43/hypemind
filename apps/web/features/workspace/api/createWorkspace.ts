import { api, WorkspaceSummary } from "@/lib/api";




type createWorkspaceType = {
	name: string,
}

type ApiResponse<T> = {
  success: boolean;
  data: T;
};


export async function createWorksacpeApi(input:createWorkspaceType) {

	const res =  await api.post<ApiResponse<WorkspaceSummary>>("/workspaces" , {input}) ;
	
	return res.data ; 

	 // why it says that response is unknow how to fix that issue .
	


}