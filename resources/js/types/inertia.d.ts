import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { User } from '.';

declare module '@inertiajs/core' {
    interface PageProps extends InertiaPageProps {
        auth?: {
            user?: User;
        };
    }
}
