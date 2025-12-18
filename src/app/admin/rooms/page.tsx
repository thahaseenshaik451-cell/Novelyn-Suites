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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
  addDocumentNonBlocking,
  updateDocumentNonBlocking,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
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
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Checkbox } from '@/components/ui/checkbox';
import type { Amenity } from '@/lib/types';

const roomSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  pricePerNight: z.coerce.number().min(1, 'Price is required'),
  maxOccupancy: z.coerce.number().min(1, 'Max occupancy is required'),
  amenities: z.array(z.string()).optional(),
});

const amenityOptions: { id: Amenity; label: string }[] = [
  { id: 'wifi', label: 'Wi-Fi' },
  { id: 'tv', label: 'TV' },
  { id: 'air-conditioning', label: 'Air Conditioning' },
  { id: 'kitchenette', label: 'Kitchenette' },
  { id: 'parking', label: 'Parking' },
  { id: 'ocean-view', label: 'Ocean View' },
];

function RoomForm({
  room,
  onFinished,
}: {
  room?: any;
  onFinished: () => void;
}) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const form = useForm<z.infer<typeof roomSchema>>({
    resolver: zodResolver(roomSchema),
    defaultValues: room || {
      name: '',
      description: '',
      pricePerNight: 0,
      maxOccupancy: 1,
      amenities: [],
    },
  });

  const onSubmit = (values: z.infer<typeof roomSchema>) => {
    if (!firestore) return;

    if (room) {
      // Update existing room
      const roomRef = doc(firestore, 'rooms', room.id);
      updateDocumentNonBlocking(roomRef, values);
      toast({ title: 'Room Updated', description: `${values.name} has been updated.` });
    } else {
      // Create new room
      const roomsCollection = collection(firestore, 'rooms');
      addDocumentNonBlocking(roomsCollection, values);
      toast({ title: 'Room Added', description: `${values.name} has been created.` });
    }
    onFinished();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Room Name</FormLabel>
              <FormControl>
                <Input placeholder="Deluxe Suite" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="A beautiful room..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="pricePerNight"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price per Night</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="250" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="maxOccupancy"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Max Occupancy</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="2" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="amenities"
          render={() => (
            <FormItem>
              <FormLabel>Amenities</FormLabel>
              <div className="grid grid-cols-2 gap-2">
              {amenityOptions.map((item) => (
                <FormField
                  key={item.id}
                  control={form.control}
                  name="amenities"
                  render={({ field }) => {
                    return (
                      <FormItem
                        key={item.id}
                        className="flex flex-row items-start space-x-3 space-y-0"
                      >
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(item.id)}
                            onCheckedChange={(checked) => {
                              return checked
                                ? field.onChange([...(field.value || []), item.id])
                                : field.onChange(
                                    field.value?.filter(
                                      (value) => value !== item.id
                                    )
                                  )
                            }}
                          />
                        </FormControl>
                        <FormLabel className="font-normal">
                          {item.label}
                        </FormLabel>
                      </FormItem>
                    )
                  }}
                />
              ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </DialogClose>
          <Button type="submit">{room ? 'Save Changes' : 'Create Room'}</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

export default function RoomsPage() {
  const firestore = useFirestore();
  const roomsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'rooms') : null),
    [firestore]
  );
  const { data: rooms, isLoading } = useCollection(roomsQuery);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<any | null>(null);

  const { toast } = useToast();

  const getImageForRoom = (roomId: string) => {
    const imageMap: { [key: string]: string } = {
      'deluxe-suite': 'room-deluxe',
      'family-apartment': 'room-family',
      'honeymoon-bungalow': 'room-honeymoon',
    };
    const imageId = imageMap[roomId] || 'room-deluxe'; // fallback
    return PlaceHolderImages.find((p) => p.id === imageId);
  };
  
  const handleDeleteRoom = (roomId: string, roomName: string) => {
    if (!firestore) return;
    const roomRef = doc(firestore, 'rooms', roomId);
    deleteDocumentNonBlocking(roomRef);
    toast({
      title: 'Room Deleted',
      description: `${roomName} has been removed.`,
      variant: 'destructive',
    });
  };

  return (
    <>
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Rooms</CardTitle>
                <CardDescription>
                  Manage your hotel rooms and their details.
                </CardDescription>
              </div>
              <DialogTrigger asChild>
                <Button onClick={() => setEditingRoom(null)}>
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Room
                </Button>
              </DialogTrigger>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="hidden w-[100px] sm:table-cell">
                    Image
                  </TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Occupancy
                  </TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">
                      Loading rooms...
                    </TableCell>
                  </TableRow>
                )}
                {!isLoading && rooms?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">
                      No rooms found.
                    </TableCell>
                  </TableRow>
                )}
                {rooms?.map((room) => {
                  const image = getImageForRoom(room.id);
                  return (
                    <TableRow key={room.id}>
                      <TableCell className="hidden sm:table-cell">
                        {image && (
                          <Image
                            alt={room.name}
                            className="aspect-square rounded-md object-cover"
                            height="64"
                            src={image.imageUrl}
                            width="64"
                          />
                        )}
                      </TableCell>
                      <TableCell className="font-medium">{room.name}</TableCell>
                      <TableCell>${room.pricePerNight} / night</TableCell>
                      <TableCell className="hidden md:table-cell">
                        {room.maxOccupancy} Guests
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              aria-haspopup="true"
                              size="icon"
                              variant="ghost"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Toggle menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                             <DropdownMenuItem onSelect={() => {
                                setEditingRoom(room);
                                setIsFormOpen(true);
                              }}>
                              Edit
                            </DropdownMenuItem>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Delete</DropdownMenuItem>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the room &quot;{room.name}&quot;.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDeleteRoom(room.id, room.name)}>
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingRoom ? 'Edit Room' : 'Add a New Room'}</DialogTitle>
            <DialogDescription>
              {editingRoom
                ? 'Update the details for this room.'
                : 'Fill out the form to add a new room to your hotel.'}
            </DialogDescription>
          </DialogHeader>
          <RoomForm room={editingRoom} onFinished={() => setIsFormOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
