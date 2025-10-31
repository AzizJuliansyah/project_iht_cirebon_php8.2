import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { SharedData, User, type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { CircleUser } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    const { auth } = usePage().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {auth?.user && (
                    <Card>
                        <CardHeader className="flex flex-row items-start gap-4">
                            <CircleUser className='h-12 w-12'/>
                            <div>
                                <CardTitle>{auth?.user?.name}</CardTitle>
                                <CardDescription>
                                    {auth?.user?.email}
                                </CardDescription>
                                <CardDescription>
                                    Anda login sebagai:{' '}
                                    {auth?.user?.admin ? 'Admin' : 'User'}
                                </CardDescription>
                            </div>
                        </CardHeader>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}
