/**
 * Turns an ISO date string into something like "just now", "5 min ago" or "2 hr ago".
 */
function timeAgo(isoDate: string): string {
    const minutes = Math.floor((Date.now() - new Date(isoDate).getTime()) / 60000);

    if (minutes < 1) {
        return "just now";
    } else if (minutes < 60) {
        return `${minutes} min ago`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
        return `${hours} hr ago`;
    }

    return `${Math.floor(hours / 24)} days ago`;
}

export { timeAgo };
