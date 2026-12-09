import { api } from "@/lib/api";
import { WorkspaceSummary } from "../types/workspace";


export async function listWorksapces(){

   const res = await api.get<{ data: WorkspaceSummary[] }>(
        `/workspaces`
      );
      return res.data ;

}