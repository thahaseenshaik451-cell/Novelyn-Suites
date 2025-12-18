'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc, setDoc } from 'firebase/firestore';
import { toast } from '@/hooks/use-toast';
import { ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function UsersPage() {
  const firestore = useFirestore();

  const usersQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'users') : null),
    [firestore]
  );
  const { data: users, isLoading: isLoadingUsers } = useCollection(usersQuery);

  const adminsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'roles_admin') : null),
    [firestore]
  );
  const { data: admins, isLoading: isLoadingAdmins } =
    useCollection(adminsQuery);

  const adminUids = useMemoFirebase(
    () => admins?.map((admin) => admin.id) || [],
    [admins]
  );

  const makeAdmin = async (uid: string, email: string) => {
    if (!firestore) return;
    try {
      const adminRef = doc(firestore, 'roles_admin', uid);
      await setDoc(adminRef, { email: email, role: 'admin' });
      toast({
        title: 'Success!',
        description: `${email} has been made an admin.`,
      });
    } catch (error) {
      console.error('Error making admin:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh!',
        description: 'Could not make user an admin.',
      });
    }
  };

  const isLoading = isLoadingUsers || isLoadingAdmins;

  return (
    <Card>
      <CardHeader>
        <CardTitle>User Management</CardTitle>
        <CardDescription>
          Grant administrator privileges to users.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && (
              <TableRow>
                <TableCell colSpan={3} className="text-center">
                  Loading users...
                </TableCell>
              </TableRow>
            )}
            {!isLoading && users?.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} className="text-center">
                  No users found.
                </TableCell>
              </TableRow>
            )}
            {users?.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  {adminUids?.includes(user.id) && (
                    <Badge>
                      <ShieldCheck className="mr-2 h-4 w-4" /> Admin
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  {!adminUids?.includes(user.id) && (
                    <Button
                      size="sm"
                      onClick={() => makeAdmin(user.id, user.email)}
                    >
                      Make Admin
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
