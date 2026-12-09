
export const quickNoteKeys = {
	all: ["quicknotes"] as const,
	list: (workspaceId: string) =>
		[...quickNoteKeys.all, "list", workspaceId] as const,
	detail: (workspaceId: string, noteId: string) => [...quickNoteKeys.all , "detail" , workspaceId , noteId] as const 
}