import InputError from '@/components/input-error';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import useFlash from '@/hooks/use-flash';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Letter, LetterProps } from '@/types/letter';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { BookOpenText, CheckCircle, CircleCheck, CircleUser, XCircle } from 'lucide-react';
import { useState } from 'react';
import { useRoute } from 'ziggy-js';

const route = useRoute();

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Surat',
        href: route('admin.letter.index'),
    },
];

export default function Index({ letters, status }: LetterProps) {
    const flash  = useFlash();

    function getLetterStatus(status: string) {
        switch (status) {
            case 'pending':
                return 'outline';
            case 'approved':
                return 'secondary';
            case 'rejected':
                return 'destructive';

            default:
                return 'default';
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Surat" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {flash?.success && (
                    <Alert className="border-green-500 bg-green-50 text-green-800">
                        <CheckCircle />
                        <AlertTitle>Berhasil</AlertTitle>
                        <AlertDescription>{flash.success}</AlertDescription>
                    </Alert>
                )}
                {flash?.error && (
                    <Alert className="border-red-500 bg-red-50 text-red-800">
                        <XCircle />
                        <AlertTitle>Berhasil</AlertTitle>
                        <AlertDescription>{flash.error}</AlertDescription>
                    </Alert>
                )}

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpenText /> Surat
                            </CardTitle>
                            <CardDescription>Kelola data surat</CardDescription>

                            <div className="flex items-center gap-2">
                                <Link
                                    href={route('admin.letter.index', {
                                        status: 'pending',
                                    })}
                                >
                                    <Button
                                        variant={
                                            status === 'pending'
                                                ? 'ghost'
                                                : 'secondary'
                                        }
                                        size={'sm'}
                                    >
                                        Pending
                                    </Button>
                                </Link>
                                <Link
                                    href={route('admin.letter.index', {
                                        status: 'approved',
                                    })}
                                >
                                    <Button
                                        variant={
                                            status === 'approved'
                                                ? 'ghost'
                                                : 'secondary'
                                        }
                                        size={'sm'}
                                    >
                                        Approved
                                    </Button>
                                </Link>
                                <Link
                                    href={route('admin.letter.index', {
                                        status: 'rejected',
                                    })}
                                >
                                    <Button
                                        variant={
                                            status === 'rejected'
                                                ? 'ghost'
                                                : 'secondary'
                                        }
                                        size={'sm'}
                                    >
                                        Rejected
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No</TableHead>
                                    <TableHead>UUID</TableHead>
                                    <TableHead>Judul</TableHead>
                                    <TableHead>Jenis Surat</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {letters.length > 0 ? (
                                    letters.map((item, index) => (
                                        <TableRow>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{item.uuid}</TableCell>
                                            <TableCell>
                                                {item.subject}
                                            </TableCell>
                                            <TableCell className="capitalize">
                                                {item.letter_type}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={getLetterStatus(
                                                        item.status,
                                                    )}
                                                >
                                                    {item.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <Link
                                                        href={route(
                                                            'admin.letter.show',
                                                            item.id,
                                                        )}
                                                    >
                                                        <Button
                                                            variant={'link'}
                                                            size={'sm'}
                                                        >
                                                            Detail
                                                        </Button>
                                                    </Link>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={6}>
                                            <Alert className="border-yellow-500 bg-yellow-50 text-yellow-800">
                                                <AlertTitle>
                                                    Data Kosong!
                                                </AlertTitle>
                                                <AlertDescription>
                                                    Belum ada data surat
                                                </AlertDescription>
                                            </Alert>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
