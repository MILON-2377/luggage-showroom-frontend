const VISITOR_COOKIE_NAME = "visitor_id";
const VISITOR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function generateVisitorId(): string {
    return crypto.randomUUID();
}

export function getOrCreateVisitorId(): string {
    if (typeof document === "undefined") {
        throw new Error("Visitor ID is only available in the browser.");
    }

    const existingCookie = document.cookie
        .split("; ")
        .find((cookie) => cookie.startsWith(`${VISITOR_COOKIE_NAME}=`));

    if (existingCookie) {
        const value = existingCookie.split("=").slice(1).join("=");

        if (
            /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
                value,
            )
        ) {
            return value;
        }
    }

    const visitorId = generateVisitorId();

    document.cookie = [
        `${VISITOR_COOKIE_NAME}=${visitorId}`,
        "Path=/",
        `Max-Age=${VISITOR_COOKIE_MAX_AGE}`,
        "SameSite=Lax",
        ...(window.location.protocol === "https:" ? ["Secure"] : []),
    ].join("; ");

    return visitorId;
}