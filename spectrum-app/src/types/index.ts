/** A chat message exchanged between client and officer. */
export interface Message {
    text: string;
    sender: 'client' | 'officer';
    time: string;
    method?: 'script' | 'composed' | 'typed' | 'quick';
}

/** Client profile visible to the officer. */
export interface User {
    name: string;
    id: string;
    "Date of Birth"?: string;
    "Education"?: string;
    "Occupation"?: string;
    "Marital Status"?: string;
    "Housing Type"?: string;
}

/** A pre-written script or quick action with display icon. */
export interface Script {
    text: string;
    icon: string;
}

/** A policy resource with original and AI-simplified versions. */
export interface Resource {
    title: string;
    original: string;
    simplified: string;
}

/** Navigation state tracking the active station. */
export interface StationState {
    currentStation: 'client' | 'officer' | 'reflection' | 'home';
}

/** Sidebar tab options available in the OfficerStation. */
export type SidebarTab = 'clarify' | 'resources' | 'details';

/** Input mode options available in the ClientStation keyboard. */
export type InputMode = 'wordbank' | 'scripts' | 'text' | 'quick';
