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
        href: route('admin.letter.index'),
    },
    {
        title: 'Detail Surat',
        href: '',
    },
];

export default function Show({ letter }: LetterProps) {
    const flash = useFlash()
    const {data, setData, patch, errors} = useForm({
        university_official: letter.university_official ? letter.university_official : '',
    }) 

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        patch(route('admin.letter.approve', letter.id));
    }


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
                            <CardDescription>
                                Detail data surat{' '}
                                <span className="font-medium">
                                    {letter.subject}
                                </span>
                            </CardDescription>
                        </div>
                        <div>
                            <Link href={route('admin.letter.index')}>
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
                                    <TableHead>Yang Mengajukan</TableHead>
                                    <TableCell>
                                        {letter.user.name} - {letter.user.email}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>UUID</TableHead>
                                    <TableCell>{letter.uuid}</TableCell>
                                </TableRow>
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

                        <Card className="my-12">
                            <CardContent>
                                <form onSubmit={handleSubmit}>
                                    <div>
                                        <Label htmlFor="university_official">
                                            Petinggi Universitas
                                        </Label>
                                        <Select
                                            value={data.university_official}
                                            onValueChange={(input) => {
                                                setData(
                                                    'university_official',
                                                    input,
                                                );
                                            }}
                                        >
                                            <SelectTrigger
                                                className={`${errors.university_official ? 'border-red-500 focus:border-red-500' : ''}`}
                                                tabIndex={1}
                                            >
                                                <SelectValue placeholder="Pilih petinggi universitas"></SelectValue>
                                            </SelectTrigger>

                                            <SelectContent>
                                                <SelectItem value="Pak Ibam (Dosen)">
                                                    Pak Ibam (Dosen)
                                                </SelectItem>
                                                <SelectItem value="Pak Aziz (Dosen)">
                                                    Pak Aziz (Dosen)
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <InputError
                                            message={errors.university_official}
                                        />
                                    </div>

                                    <div className="mt-5 flex items-center gap-2">
                                        {(letter.status === 'pending' ||
                                            letter.status === 'rejected') && (
                                            <Button
                                                type="submit"
                                                variant={'outline'}
                                                size={'sm'}
                                            >
                                                Setujui
                                            </Button>
                                        )}
                                        <Link href={route('admin.letter.reject', letter.id)}>
                                            <Button
                                                type="button"
                                                variant={'destructive'}
                                                size={'sm'}
                                            >
                                                Tolak
                                            </Button>
                                        </Link>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
