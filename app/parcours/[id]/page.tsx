import ClientPage from "./ClientPage";

export function generateStaticParams() {
  return [
    { id: 'prompt-engineering' },
    { id: 'optimisation-contenus' },
    { id: 'agent-immobilier' }
  ];
}

export default function Page({ params }: { params: { id: string } }) {
  return <ClientPage params={params} />;
}
