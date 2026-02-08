import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter } from "@/components/ui/card";
import Image from "next/image";

interface MenuItemProps {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
}

export default function MenuItem({
  name,
  description,
  price,
  imageUrl,
}: MenuItemProps) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 overflow-hidden gap-0">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <Image
        src={
          imageUrl ||
          "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg"
        }
        alt="Event cover"
        width={400}
        height={225}
        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
      />

      <div className="flex items-center justify-between gap-4 p-6">
        <h3 className="text-lg font-semibold leading-none">{name}</h3>
        <Badge variant="secondary">{"$" + price}</Badge>
      </div>

      <CardDescription className="px-6 pb-6">{description}</CardDescription>

      <CardFooter className="pt-0">
        <Button className="w-full">View Drink</Button>
      </CardFooter>
    </Card>
  );
}
