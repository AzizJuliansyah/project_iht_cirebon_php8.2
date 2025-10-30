import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { BookOpen, BookOpenText, Folder, LayoutGrid } from 'lucide-react';
import AppLogo from './app-logo';
import { useRoute } from 'ziggy-js';


export function AppSidebar() {
    const route = useRoute();
    const { auth } = usePage().props;
    const userRole = auth?.user?.admin;

    const userNavItems: NavItem[] = [
        {
            title: 'Dashboard User',
            href: dashboard(),
            icon: LayoutGrid,
        },
        {
            title: 'Surat',
            href: route('user.letter.index'),
            icon: BookOpenText,
        },
    ];

    const adminNavItems: NavItem[] = [
        {
            title: 'Dashboard Admin',
            href: dashboard(),
            icon: LayoutGrid,
        },
        {
            title: 'Surat',
            href: route('admin.letter.index'),
            icon: BookOpenText,
        },
    ];

    const footerNavItems: NavItem[] = [
        {
            title: 'Repository',
            href: 'https://github.com/laravel/react-starter-kit',
            icon: Folder,
        },
        {
            title: 'Documentation',
            href: 'https://laravel.com/docs/starter-kits#react',
            icon: BookOpen,
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={userRole ? adminNavItems : userNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
