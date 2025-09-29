import { type AutomergeUrl } from "@automerge/react";
import { createContext, use } from "react";

export const GameUrlContext = createContext<AutomergeUrl | null>(null);

export const useGame = () => {
	const gameUrl = use(GameUrlContext);
	if (!gameUrl) {
		throw Error("Failed to find selected game in Context");
	}
	return gameUrl;
};
