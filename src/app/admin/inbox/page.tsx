'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { format } from 'date-fns';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function InboxPage() {
  const firestore = useFirestore();
  const messagesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'contacts'), orderBy('submittedAt', 'desc'))
        : null,
    [firestore]
  );
  const { data: messages, isLoading } = useCollection(messagesQuery);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inbox</CardTitle>
        <CardDescription>
          Messages from your website's contact form.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="text-center text-muted-foreground">
            Loading messages...
          </div>
        )}
        {!isLoading && messages?.length === 0 && (
          <div className="text-center text-muted-foreground py-8">
            You have no messages.
          </div>
        )}
        {messages && messages.length > 0 && (
          <Accordion type="single" collapsible className="w-full">
            {messages.map((msg) => (
              <AccordionItem key={msg.id} value={msg.id}>
                <AccordionTrigger>
                  <div className="flex items-center gap-4 w-full pr-4">
                    <Avatar>
                        <AvatarFallback>{msg.name.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1 flex-1 text-left">
                        <p className="font-semibold">{msg.name}</p>
                        <p className="text-xs text-muted-foreground">{msg.email}</p>
                    </div>
                    <div className="text-xs text-muted-foreground text-right">
                        {msg.submittedAt ? format(msg.submittedAt.toDate(), 'PPP p') : 'Just now'}
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="prose prose-sm max-w-none px-4 py-2 bg-muted/50 rounded-md">
                  <p>{msg.message}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </CardContent>
    </Card>
  );
}
