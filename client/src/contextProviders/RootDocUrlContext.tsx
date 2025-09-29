import type { AutomergeUrl } from "@automerge/react";
import { createContext, use } from "react";

export const RootDocContext = createContext<AutomergeUrl | null>(null);

export const useRootDoc = (): AutomergeUrl => {
	const root = use(RootDocContext);
	if (!root) {
		throw Error("Failed to find Game Docs in Context");
	}
	return root;
};
