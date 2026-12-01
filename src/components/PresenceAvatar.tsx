
'use client';

import { usePresenceStore } from "@/lib/hooks/usePresenceStore";
import { Avatar } from "@heroui/react";
import { transformImageUrl } from "@/lib/util";

type Props = {
    userId: string;
    src?: string | null;
}

export default function PresenceAvatar({ userId, src }: Props) {

    const members = usePresenceStore(state => state.members);
    const isActive = members.includes(userId);

    return (
        <div className="relative inline-flex shrink-0">
            <Avatar>
                <Avatar.Image
                    src={transformImageUrl(src) || '/images/user.png'}
                />
            </Avatar>

            {isActive && (
                <span className="absolute -right-0.5 -top-0.5 z-20 flex size-4 items-center justify-center rounded-full border-2 border-white bg-green-500 dark:border-gray-800" />
            )}
        </div>
    );
}
