/// <reference types="vite/client" />

// Declaration merging with the ImportMetaEnv of vite/client.
// eslint-disable-next-line no-unused-vars
interface ImportMetaEnv {
	/** Overrides the contact form endpoint (local tests against a dashboard on localhost). */
	readonly VITE_CONTACT_ENDPOINT?: string;
}
