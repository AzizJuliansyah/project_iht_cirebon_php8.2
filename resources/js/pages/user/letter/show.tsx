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
import { ArrowLeft, BookOpenText, CheckCircle, CircleCheck, CircleUser, XCircle } from 'lucide-react';
import { useState } from 'react';
import { useRoute } from 'ziggy-js';

const route = useRoute()

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Surat',
        href: route('user.letter.index'),
    },
    {
        title: 'Detail Surat',
        href: '',
    },
];

export default function Show({ letter }: LetterProps) {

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
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpenText /> Surat
                            </CardTitle>
                            <CardDescription>
                                Detail data surat{' '}
                                <span className="font-medium">
                                    {letter.subject}
                                </span>
                            </CardDescription>
                        </div>
                        <div>
                            <Link href={route('user.letter.index')}>
                                <Button>
                                    <ArrowLeft /> Kembali
                                </Button>
                            </Link>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <Table className="border">
                            <TableBody>
                                <TableRow>
                                    <TableHead>Judul</TableHead>
                                    <TableCell>{letter.subject}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Deskripsi</TableHead>
                                    <TableCell>{letter.description}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Jenis Surat</TableHead>
                                    <TableCell>{letter.letter_type}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Status Surat</TableHead>
                                    <TableCell>
                                        <Badge
                                            variant={getLetterStatus(
                                                letter.status,
                                            )}
                                            className="capitalize"
                                        >
                                            {letter.status}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Disetujui oleh</TableHead>
                                    <TableCell>
                                        {letter.university_official ? (
                                            <span>
                                                {letter.university_official}
                                            </span>
                                        ) : (
                                            <>-</>
                                        )}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Tanggal disetujui</TableHead>
                                    <TableCell>
                                        {letter.approved_at ? (
                                            <span>{letter.approved_at}</span>
                                        ) : (
                                            <>-</>
                                        )}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>File Surat</TableHead>
                                    <TableCell>
                                        {letter.file_pdf && (
                                            <iframe
                                                src={`/storage/letters/${letter.file_pdf}`}
                                                width={'100%'}
                                                height={'600px'}
                                            ></iframe>
                                        )}
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
