

import { useMutation, useQueryClient } from "@tanstack/react-query"
import {createWorksacpeApi } from "../api/createWorkspace"
import { workspaceKeys } from "../workspace-keys"

export const useCreateWorkspcae = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: createWorksacpeApi,



		onSuccess: (_createWorkspace, variables) => {

			queryClient.invalidateQueries({
				queryKey: workspaceKeys.list()
			})

			


		},

		onError: () => {
			// we will have our custom appError and we
			//  will have the right thing when we write the
			// right thing . 

		}


	}

	)




} 



