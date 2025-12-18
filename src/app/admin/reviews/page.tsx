'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
  updateDocumentNonBlocking,
} from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Check, ThumbsDown } from 'lucide-react';

export default function ReviewsPage() {
  const firestore = useFirestore();
  const reviewsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'reviews') : null),
    [firestore]
  );
  const { data: reviews, isLoading } = useCollection(reviewsQuery);

  const handleApproval = (id: string, approved: boolean) => {
    if (!firestore) return;
    const reviewRef = doc(firestore, 'reviews', id);
    updateDocumentNonBlocking(reviewRef, { approved });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reviews</CardTitle>
        <CardDescription>
          Manage and approve customer reviews.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading && <p>Loading reviews...</p>}
        {!isLoading && reviews?.length === 0 && <p>No reviews to display.</p>}
        {reviews?.map((review) => (
          <Card key={review.id} className="p-4">
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">{review.customerName}</p>
                <p className="text-sm text-muted-foreground">
                  Rating: {review.rating}/5
                </p>
                <p className="mt-2">{review.comment}</p>
              </div>
              <div className="flex items-center gap-2">
                {!review.approved ? (
                  <>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleApproval(review.id, true)}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleApproval(review.id, false)}
                    >
                      <ThumbsDown className="h-4 w-4" />
                    </Button>
                  </>
                ) : (
                  <span className="text-sm text-green-600">Approved</span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
