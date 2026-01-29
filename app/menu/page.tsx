import React from 'react'
import { getDrinks } from '@/app/api/sanity';
import { Drink } from '@/app/types/drink';
import { urlFor } from '@/sanity/lib/image';
import Image from 'next/image';

/**
 * Sample menu page
 */

export default async function Menu() {
  const drinks = await getDrinks();

  return (
    (drinks.map((drink: Drink) => (
      <div key={drink._id}>
        <h2>{drink.name}</h2>
        <p>{drink.description}</p>
        <p>${drink.price}</p>
        {drink.image &&
          <Image
            src={urlFor(drink.image).width(400).url()}
            alt={drink.name}
            width={400}
            height={400}
          />}
      </div>
    )))
  )
}
