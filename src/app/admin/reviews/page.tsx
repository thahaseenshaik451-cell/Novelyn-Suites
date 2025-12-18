import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check, ThumbsDown } from 'lucide-react';

export default function ReviewsPage() {
  // Placeholder data
  const reviews = [
    {
      id: '1',
      customerName: 'Priya Patel',
      rating: 4,
      comment: 'A beautiful hotel with a great location. The staff was friendly and helpful. The only downside was the slightly slow Wi-Fi.',
      status: 'Pending',
    },
    {
      id: '2',
      customerName: 'Carlos Garcia',
      rating: 5,
      comment: 'Amazing experience! I would recommend this to everyone.',
      status: 'Approved',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reviews</CardTitle>
        <CardDescription>
          Manage and approve customer reviews.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id} className="p-4">
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">{review.customerName}</p>
                <p className="text-sm text-muted-foreground">Rating: {review.rating}/5</p>
                <p className="mt-2">{review.comment}</p>
              </div>
              <div className="flex items-center gap-2">
                {review.status === 'Pending' && (
                  <>
                    <Button variant="outline" size="icon">
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <ThumbsDown className="h-4 w-4" />
                    </Button>
                  </>
                )}
                 {review.status === 'Approved' && (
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
