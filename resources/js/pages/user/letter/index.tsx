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
        href: route('user.letter.index'),
    },
];

export default function Index({ letters, status }: LetterProps) {
    const flash  = useFlash();
    const [dialogInput, setDialogInput] = useState(false);
    const [dialogDelete, setDialogDelete] = useState(false);

    const [deleteData, setDeleteData] = useState<Letter | null>(null);
    const [editData, setEditData] = useState<Letter | null>(null)

    const { data, setData, post, delete: destroy, processing, errors, reset } = useForm<{
        subject: string;
        description: string;
        letter_type: string;
        file_pdf: File | null;
        _method?: string;
    }>({
        subject: '',
        description: '',
        letter_type: '',
        file_pdf: null,
    });


    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editData) {
            post(route('user.letter.update', editData.id), {
                onSuccess: () => {
                    setDialogInput(false);
                    reset();
                },
            });
        } else {
            post(route('user.letter.store'), {
                onSuccess: () => {
                    setDialogInput(false);
                    reset();
                },
            });
        }
    }

    function handleDestroy() {
        if (!deleteData) return;

        destroy(route('user.letter.destroy', deleteData.id), {
            onSuccess: () => {
                setDialogDelete(false);
                setDeleteData(null);
            },
        });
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
                            <CardDescription>Kelola data surat</CardDescription>

                            <div className="flex items-center gap-2">
                                <Link
                                    href={route('user.letter.index', {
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
                                    href={route('user.letter.index', {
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
                                    href={route('user.letter.index', {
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
                        <div>
                            <Button
                                onClick={() => {
                                    setDialogInput(true);
                                    reset();
                                }}
                            >
                                Ajukan Surat
                            </Button>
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
                                                            'user.letter.show',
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
                                                    <Button
                                                        variant={'ghost'}
                                                        size={'sm'}
                                                        onClick={() => {
                                                            setDialogInput(
                                                                true,
                                                            );
                                                            setEditData(item);
                                                            setData({
                                                                subject:
                                                                    item.subject,
                                                                description:
                                                                    item.description,
                                                                letter_type:
                                                                    item.letter_type,
                                                            });
                                                        }}
                                                    >
                                                        Edit
                                                    </Button>
                                                    <Button
                                                        variant={'destructive'}
                                                        size={'sm'}
                                                        onClick={() => {
                                                            setDialogDelete(
                                                                true,
                                                            );
                                                            setDeleteData(item);
                                                        }}
                                                    >
                                                        Hapus
                                                    </Button>
                                                    {/* <Button
                                                        variant={'destructive'}
                                                        size={'sm'}
                                                        onClick={() => {
                                                            if (
                                                                window.confirm(
                                                                    'Apakah kamu yakin ingin menghapus data ini?',
                                                                )
                                                            ) {
                                                                destroy(
                                                                    route(
                                                                        'user.letter.destroy',
                                                                        item.id,
                                                                    ),
                                                                );
                                                            }
                                                        }}
                                                    >
                                                        Hapus
                                                    </Button> */}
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

            <Dialog open={dialogInput} onOpenChange={setDialogInput}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Form surat</DialogTitle>
                        <DialogDescription>
                            Isi formulir untuk input surat
                        </DialogDescription>
                    </DialogHeader>

                    <CardContent className="p-0">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="subject">Judul</Label>
                                <Input
                                    id="subject"
                                    type="text"
                                    name="subject"
                                    value={data.subject}
                                    onChange={(input) => {
                                        setData('subject', input.target.value);
                                    }}
                                    className={`${errors.subject ? 'border-red-500 focus:border-red-500' : ''}`}
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="subject"
                                    placeholder="Masukkan judul"
                                />
                                <InputError message={errors.subject} />
                            </div>

                            <div>
                                <Label htmlFor="description">Deskripsi</Label>
                                <Textarea
                                    id="description"
                                    name="description"
                                    value={data.description}
                                    onChange={(input) => {
                                        setData(
                                            'description',
                                            input.target.value,
                                        );
                                    }}
                                    className={`${errors.description ? 'border-red-500 focus:border-red-500' : ''}`}
                                    tabIndex={1}
                                    autoComplete="description"
                                    placeholder="Masukkan deskripsi"
                                />
                                <InputError message={errors.description} />
                            </div>

                            <div>
                                <Label htmlFor="letter_type">Jenis surat</Label>
                                <Select
                                    value={data.letter_type}
                                    onValueChange={(input) => {
                                        setData('letter_type', input);
                                    }}
                                >
                                    <SelectTrigger
                                        className={`${errors.letter_type ? 'border-red-500 focus:border-red-500' : ''}`}
                                        tabIndex={1}
                                    >
                                        <SelectValue placeholder="Pilih jenis surat"></SelectValue>
                                    </SelectTrigger>

                                    <SelectContent>
                                        <SelectItem value="surat akademik">
                                            Surat Akademik
                                        </SelectItem>
                                        <SelectItem value="surat administrasi">
                                            Surat Administrasi
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.letter_type} />
                            </div>

                            <div>
                                <Label htmlFor="file_pdf">File</Label>
                                <Input
                                    id="file_pdf"
                                    type="file"
                                    name="file_pdf"
                                    onChange={(input) => {
                                        setData(
                                            'file_pdf',
                                            input.target.files
                                                ? input.target.files[0]
                                                : null,
                                        );
                                    }}
                                    className={`${errors.file_pdf ? 'border-red-500 focus:border-red-500' : ''}`}
                                    accept="application/pdf"
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="file_pdf"
                                    placeholder="Masukkan judul"
                                />
                                <InputError message={errors.file_pdf} />
                            </div>

                            <div className="flex items-center justify-end gap-2">
                                <Button
                                    type="button"
                                    variant={'ghost'}
                                    onClick={() => {
                                        setDialogInput(false);
                                        reset();
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit">Submit</Button>
                            </div>
                        </form>
                    </CardContent>
                </DialogContent>
            </Dialog>

            <Dialog open={dialogDelete} onOpenChange={setDialogDelete}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Hapus petinggi universitas</DialogTitle>
                        <DialogDescription>
                            Apakah anda yakin ingin menghapus petinggi
                            universitas{' '}
                            <span className="font-medium">
                                {deleteData?.subject}
                            </span>
                            ?
                        </DialogDescription>
                    </DialogHeader>

                    <CardContent className="p-0">
                        <div className="flex items-center justify-end gap-2">
                            <Button
                                type="button"
                                variant={'ghost'}
                                onClick={() => {
                                    setDialogDelete(false);
                                    setDeleteData(null);
                                }}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant={'destructive'}
                                onClick={handleDestroy}
                            >
                                Hapus
                            </Button>
                        </div>
                    </CardContent>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
