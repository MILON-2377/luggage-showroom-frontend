"use client";

import { AddPasskeyCard } from "./AddPasskeyCard";
import { PasskeyListCard } from "./PasskeyListCard";

export function PasskeyCard() {
    return (
        <div className="space-y-6">
            <AddPasskeyCard />
            <PasskeyListCard />
        </div>
    );
}