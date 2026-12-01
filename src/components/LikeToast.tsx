'use client';

import { transformImageUrl } from "@/lib/util";
import { toast } from "@heroui/react";
import Link from "next/link";
import Image from "next/image";

export const likeToast = ({
    name,
    image,
    userId
}: {
    name: string;
    image: string;
    userId: string;
}) => {
    toast(
        <Link
            href={`/members/${userId}`}
            className="font-semibold hover:underline"
        >
            {name} has Liked you!
        </Link>,
        {
            indicator: (
                <Image
                    src={transformImageUrl(image) || '/images/user.png'}
                    height={40}
                    width={40}
                    alt="sender image"
                    className="rounded-full object-cover"
                />
            ),
            description: (
                <Link
                    href={`/members/${userId}`}
                    className="text-sm hover:underline"
                >
                    Click to view
                </Link>
            ),
            variant: 'accent',
            timeout: 5000
        }
    );
};