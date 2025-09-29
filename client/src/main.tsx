import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
	IndexedDBStorageAdapter,
	Repo,
	RepoContext,
	WebSocketClientAdapter,
} from "@automerge/react";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import _adapter from "webrtc-adapter";
import { defaultRootDoc, loadRootDoc, storeRootDoc } from "./documents.ts";
import { RootDocContext } from "./contextProviders/RootDocUrlContext.tsx";
import { App } from "./App.tsx";

const repo = new Repo({
	network: [new WebSocketClientAdapter("ws://localhost:3000")],
	storage: new IndexedDBStorageAdapter("travellers-app"),
});

const savedRootDocUrl = loadRootDoc() ?? repo.create(defaultRootDoc()).url;
storeRootDoc(savedRootDocUrl);

createRoot(document.getElementById("root")!).render(
	<RepoContext value={repo}>
		<RootDocContext value={savedRootDocUrl}>
			<StrictMode>
				<Suspense fallback={<div>Loading...</div>}>
					<App />
				</Suspense>
			</StrictMode>
		</RootDocContext>
	</RepoContext>,
);
