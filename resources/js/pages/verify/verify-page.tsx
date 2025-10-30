import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useRoute } from 'ziggy-js';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Letter } from '@/types/letter';
import { ArrowLeft, BookOpenText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface VerifyPageProps {
    canRegister?: boolean;
    letter: Letter;
}

export default function VerifyPage({ canRegister, letter }: VerifyPageProps) {
    const { auth } = usePage<SharedData>().props;
    const route = useRoute();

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
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <div className="flex min-h-screen flex-col items-center bg-[#FDFDFC] p-6 text-[#1b1b18] lg:justify-center lg:p-8 dark:bg-[#0a0a0a]">
                <header className="mb-6 w-full max-w-[335px] text-sm not-has-[nav]:hidden lg:max-w-4xl">
                    <nav className="flex items-center justify-end gap-4">
                        {auth.user ? (
                            <>
                                <Link
                                    href={route('verify-form')}
                                    className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                                >
                                    Verifikasi Surat
                                </Link>
                                <Link
                                    href={dashboard()}
                                    className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                                >
                                    Dashboard
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href={route('verify-form')}
                                    className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                                >
                                    Verifikasi Surat
                                </Link>
                                <Link
                                    href={login()}
                                    className="inline-block rounded-sm border border-transparent px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#19140035] dark:text-[#EDEDEC] dark:hover:border-[#3E3E3A]"
                                >
                                    Log in
                                </Link>
                                {canRegister && (
                                    <Link
                                        href={register()}
                                        className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                                    >
                                        Register
                                    </Link>
                                )}
                            </>
                        )}
                    </nav>
                </header>
                <div className="flex w-full items-center justify-center opacity-100 transition-opacity duration-750 lg:grow starting:opacity-0">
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
                                            {letter.user.name} -{' '}
                                            {letter.user.email}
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
                                        <TableCell>
                                            {letter.description}
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableHead>Jenis Surat</TableHead>
                                        <TableCell>
                                            {letter.letter_type}
                                        </TableCell>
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
                                                <span>
                                                    {letter.approved_at}
                                                </span>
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
                <div className="hidden h-14.5 lg:block"></div>
            </div>
        </>
    );
}
