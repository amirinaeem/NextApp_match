'use client';

import { Button, toast } from "@heroui/react";
import ProfileForm from "../register/ProfileForm";
import { useForm } from "react-hook-form";
import { ProfileSchema } from "@/lib/schemas/registerSchema";
import { User } from "better-auth";
import { createMemberProfile } from "@/server/actions/members";
import { useRouter } from "next/navigation";


type Props = {
    user: User
}


export default function CompleteProfileForm({ user }: Props) {

    const router = useRouter();

    const { handleSubmit, control, setValue, formState: { isSubmitting, isValid } } = useForm<ProfileSchema>();


    const onSubmit = async (data: ProfileSchema) => {
        const result = await createMemberProfile(user, data);
        if (result.status === 'error') {
            toast.danger(result.error);
            return;
        };

        toast.success("Profile Completed Successfully");
        router.push('/members')
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} >
            {/* Profile fields go here*/}

            <ProfileForm control={control} setValue={setValue} />

            <Button type="submit" variant="primary" isDisabled={isSubmitting || !isValid} >
                {isSubmitting ? 'Saving...' : 'Complete profile'}
            </Button>
        </form>
    )
}