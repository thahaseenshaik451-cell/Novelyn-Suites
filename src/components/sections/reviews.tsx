'use client';

import { useState } from 'react';
import { Star, MessageSquarePlus } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import {
  addDocumentNonBlocking,
  useCollection,
  useFirestore,
  useMemoFirebase,
} from '@/firebase';
import { collection, query, where, serverTimestamp } from 'firebase/firestore';

const reviewSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters.'),
  rating: z.number().min(1, 'Please select a rating.').max(5),
  comment: z.string().min(10, 'Comment must be at least 10 characters.'),
});

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5 text-accent">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-5 w-5 ${
            i < rating ? 'fill-current' : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
}

function ReviewForm({ setOpen }: { setOpen: (open: boolean) => void }) {
  const { toast } = useToast();
  const firestore = useFirestore();

  const form = useForm<z.infer<typeof reviewSchema>>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { customerName: '', rating: 0, comment: '' },
  });

  async function onSubmit(values: z.infer<typeof reviewSchema>) {
    if (!firestore) return;
    const reviewsCol = collection(firestore, 'reviews');
    addDocumentNonBlocking(reviewsCol, {
      ...values,
      approved: false,
      submissionDate: serverTimestamp(),
      // In a real app, you'd associate this with a room and stay
      roomId: 'deluxe-suite',
      stayDate: new Date().toISOString(),
    });

    toast({
      title: 'Review Submitted!',
      description:
        'Thank you for your feedback. Your review is pending approval.',
    });
    form.reset();
    setOpen(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="customerName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Your Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="rating"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Rating</FormLabel>
              <FormControl>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-8 w-8 cursor-pointer text-accent transition-colors ${
                        i < field.value ? 'fill-current' : ''
                      }`}
                      onClick={() => field.onChange(i + 1)}
                    />
                  ))}
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="comment"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Your Review</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell us about your stay..."
                  rows={4}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit Review</Button>
      </form>
    </Form>
  );
}

export default function Reviews() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const firestore = useFirestore();

  const reviewsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'reviews'), where('approved', '==', true))
        : null,
    [firestore]
  );
  const { data: reviews, isLoading } = useCollection(reviewsQuery);

  return (
    <section id="reviews" className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-bold text-primary md:text-5xl">
            Words from Our Guests
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            See what our guests have to say about their experience at Novelyn
            Suites.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {isLoading && <p>Loading reviews...</p>}
          {reviews?.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage
                        src={`https://i.pravatar.cc/150?u=${review.id}`}
                      />
                      <AvatarFallback>
                        {review.customerName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">
                        {review.customerName}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {review.submissionDate
                          ? formatDistanceToNow(
                              review.submissionDate.toDate()
                            ) + ' ago'
                          : ''}
                      </p>
                    </div>
                    <div className="ml-auto">
                      <StarRating rating={review.rating} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="italic text-foreground/80">
                    "{review.comment}"
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button size="lg" variant="outline">
                <MessageSquarePlus className="mr-2 h-5 w-5" />
                Leave a Review
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">
                  Share Your Experience
                </DialogTitle>
              </DialogHeader>
              <ReviewForm setOpen={setIsFormOpen} />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
