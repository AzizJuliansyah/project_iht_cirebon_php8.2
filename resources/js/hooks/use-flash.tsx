import { usePage } from "@inertiajs/react";


export default function useFlash() {
    const { flash } = usePage().props as {
        flash?: {
            success: string;
            error: string;
        }
    }

    return flash
}