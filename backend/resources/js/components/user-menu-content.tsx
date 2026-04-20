import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { UserInfo } from '@/components/user-info';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { type User } from '@/types';
import { Link } from '@inertiajs/react';
import { LogOut, Settings, FileText } from 'lucide-react';

interface UserMenuContentProps {
    user: User;
}

export function UserMenuContent({ user }: UserMenuContentProps) {
    const cleanup = useMobileNavigation();

    return (
        <>
            <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-right text-sm">
                    <UserInfo user={user} showEmail={true} />
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                    <Link className="flex w-full items-center gap-2" href={route('complaints.user')} as="button" prefetch onClick={cleanup}>
                        <FileText className="h-4 w-4" />
                        شكاواي
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link className="flex w-full items-center gap-2" href={route('profile.edit')} as="button" prefetch onClick={cleanup}>
                        <Settings className="h-4 w-4" />
                        الإعدادات
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
                <Link className="flex w-full items-center gap-2" method="post" href={route('logout')} as="button" onClick={cleanup}>
                    <LogOut className="h-4 w-4" />
                    تسجيل الخروج
                </Link>
            </DropdownMenuItem>
        </>
    );
}
