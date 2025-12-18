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
import { Badge } from '@/components/ui/badge';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { format } from 'date-fns';

export default function BookingsPage() {
  const firestore = useFirestore();
  const bookingsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'bookings') : null),
    [firestore]
  );
  const { data: bookings, isLoading } = useCollection(bookingsQuery);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bookings</CardTitle>
        <CardDescription>Manage your hotel bookings.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Check-in</TableHead>
              <TableHead>Check-out</TableHead>
              <TableHead>Confirmation #</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  Loading bookings...
                </TableCell>
              </TableRow>
            )}
            {!isLoading && bookings?.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  No bookings found.
                </TableCell>
              </TableRow>
            )}
            {bookings?.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell>{booking.customerName}</TableCell>
                <TableCell>{booking.customerEmail}</TableCell>
                <TableCell>
                  {format(new Date(booking.checkInDate), 'PPP')}
                </TableCell>
                <TableCell>
                  {format(new Date(booking.checkOutDate), 'PPP')}
                </TableCell>
                <TableCell>
                  <Badge variant={'secondary'}>
                    {booking.confirmationNumber}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
