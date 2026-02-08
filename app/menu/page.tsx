import React from "react";
import { getDrinks } from "@/app/api/sanity";
import { Drink } from "@/app/types/drink";
import { urlFor } from "@/sanity/lib/image";
import MenuItem from "./components/menu-item";

export default async function Menu() {
  const drinks = await getDrinks();

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {drinks.map((drink: Drink) => (
        <MenuItem
          key={drink._id}
          name={drink.name}
          description={drink.description}
          price={drink.price}
          imageUrl={drink.image ? urlFor(drink.image).width(400).url() : ""}
        />
      ))}
    </div>
  );
}
