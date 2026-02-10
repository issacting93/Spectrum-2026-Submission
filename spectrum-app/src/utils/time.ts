/** Returns the current time formatted as HH:MM (e.g. "02:30 PM"). */
export function formatTime(): string {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
