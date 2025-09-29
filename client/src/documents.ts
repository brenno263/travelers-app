import { isValidAutomergeUrl, type AutomergeUrl } from "@automerge/react";

const ROOT_DOC_STORAGE_KEY = "root_doc";

export const loadGameFromURL = (): AutomergeUrl | null => {
	// pull the root doc ID from the URL hash. ie. http://localhost:5172/#docId
	const rootDocUrlHash = document.location.hash.substring(1);
	if (!rootDocUrlHash) {
		return null;
	}

	if (!isValidAutomergeUrl(rootDocUrlHash)) {
		console.error(`Could not find document by url in hash: ${rootDocUrlHash}`);
		document.location.hash = "";
		return null;
	}
	return rootDocUrlHash;
};

export const storeGameInURL = (gameUrl: AutomergeUrl) => {
	document.location.hash = gameUrl;
};

export const storeRootDoc = (rootDocUrl: AutomergeUrl) => {
	localStorage.setItem(ROOT_DOC_STORAGE_KEY, rootDocUrl);
};

export const loadRootDoc = (): AutomergeUrl | null => {
	const storedUrl = localStorage.getItem(ROOT_DOC_STORAGE_KEY);
	if (isValidAutomergeUrl(storedUrl)) {
		return storedUrl;
	} else {
		return null;
	}
};

export interface RootDoc {
	selectedGame: AutomergeUrl | null;
	games: AutomergeUrl[];
}

export const defaultRootDoc = (): RootDoc => {
	return {
		selectedGame: null,
		games: [],
	};
};

export interface GameDoc {
	name: string;
	characters: AutomergeUrl[];
	planets: AutomergeUrl[];
}

export const defaultGameDoc = (): GameDoc => {
	return {
		name: "Untitled",
		characters: [],
		planets: [],
	};
};

export interface CharacterDoc {
	name: string;
}

export const defaultCharacterDoc = (): CharacterDoc => {
	return {
		name: "Nameless",
	};
};

export interface PlanetDoc {
	name: string;
}
export const defaultPlanetDoc = (): PlanetDoc => {
	return {
		name: "Nameless Planet",
	};
};
