import ClientPage from "./ClientPage";

export function generateStaticParams() {
  return [
    { id: 'prompt-engineering' },
    { id: 'optimisation-contenus' }
  ];
}

export default function Page({ params }: { params: { id: string } }) {
  return <ClientPage params={params} />;
}
