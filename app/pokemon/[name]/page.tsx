import PokemonResult from "@/components/PokemonResult";

type PageProps = {
  params: Promise<{
    name: string;
  }>;
};

export default async function PokemonPage({ params }: PageProps) {
  const { name } = await params;

  return (
    <main>
      <PokemonResult name={name} />
    </main>
  );
}
