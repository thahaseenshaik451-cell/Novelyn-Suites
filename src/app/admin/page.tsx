'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { BedDouble, CalendarCheck, Star } from 'lucide-react';

export default function AdminDashboard() {
  const firestore = useFirestore();

  const roomsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'rooms') : null),
    [firestore]
  );
  const { data: rooms } = useCollection(roomsQuery);

  const bookingsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'bookings') : null),
    [firestore]
  );
  const { data: bookings } = useCollection(bookingsQuery);

  const pendingReviewsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'reviews'), where('approved', '==', false))
        : null,
    [firestore]
  );
  const { data: pendingReviews } = useCollection(pendingReviewsQuery);

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rooms</CardTitle>
            <BedDouble className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{rooms?.length ?? '...'}</div>
            <p className="text-xs text-muted-foreground">
              Available rooms for booking
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Bookings
            </CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {bookings?.length ?? '...'}
            </div>
            <p className="text-xs text-muted-foreground">
              Total confirmed bookings
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Reviews
            </CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {pendingReviews?.length ?? '...'}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Recent Bookings</CardTitle>
            <CardDescription>
              A list of the most recent bookings.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Placeholder for recent bookings list */}
            <p>Recent bookings will be displayed here.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
