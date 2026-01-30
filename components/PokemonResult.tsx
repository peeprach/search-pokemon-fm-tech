"use client";

import { useQuery } from "@apollo/client/react";
import { GET_POKEMON } from "@/graphql/queries";
import Link from "next/link";

type PokemonAttack = {
  name: string;
  type: string;
  damage: number;
};

type PokemonEvolution = {
  id: string;
  name: string;
  image: string;
};

type Pokemon = {
  id: string;
  name: string;
  image: string;
  types: string[];
  attacks: {
    fast: PokemonAttack[];
    special: PokemonAttack[];
  };
  evolutions: PokemonEvolution[] | null;
};

type PokemonQueryData = {
  pokemon: Pokemon | null;
};


export default function PokemonResult({ name }: { name: string }) {
  const { data, loading, error } = useQuery<PokemonQueryData>(GET_POKEMON, {
    variables: { name },
  });

  if (loading) return <p>Loading...</p>;
  if (error || !data?.pokemon) return <p>❌ NO Pokemon</p>;

  const p = data.pokemon;

  return (
    <div>
      <h2>{p.name}</h2>
      <img src={p.image} alt={p.name} width={200} />

      <h3>Types</h3>
      <ul>
        {p.types.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <h3>Fast Attacks</h3>
      {p.attacks.fast.map((a) => (
        <p key={a.name}>
          {a.name} – {a.type} ({a.damage})
        </p>
      ))}

      <h3>Special Attacks</h3>
      {p.attacks.special.map((a) => (
        <p key={a.name}>
          {a.name} – {a.type} ({a.damage})
        </p>
      ))}

      <h3>Evolutions</h3>
      {p.evolutions ? (
        p.evolutions.map((e) => (
            <Link key={e.id} href={`/pokemon/${e.name}`}>



            <p style={{ cursor: "pointer", color: "blue" }}>{e.name}</p>
          </Link>
        ))
      ) : (
        <p>No more evolution</p>
      )}
    </div>
  );
}
