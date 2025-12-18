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
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

export default function RoomsPage() {
  const firestore = useFirestore();
  const roomsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'rooms') : null),
    [firestore]
  );
  const { data: rooms, isLoading } = useCollection(roomsQuery);

  // This is a temporary lookup to associate rooms with images from the placeholder file.
  // In a real app, the image URL would likely be stored directly in the room document.
  const getImageForRoom = (roomId: string) => {
    // A simple mapping logic, you can adjust as needed.
    const imageMap: { [key: string]: string } = {
      'deluxe-suite': 'room-deluxe',
      'family-apartment': 'room-family',
      'honeymoon-bungalow': 'room-honeymoon',
    };
    const imageId = imageMap[roomId] || 'room-deluxe'; // fallback
    return PlaceHolderImages.find((p) => p.id === imageId);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Rooms</CardTitle>
            <CardDescription>
              Manage your hotel rooms and their details.
            </CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Room
          </Button>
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
              <TableHead className="hidden md:table-cell">Occupancy</TableHead>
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
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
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
  );
}
