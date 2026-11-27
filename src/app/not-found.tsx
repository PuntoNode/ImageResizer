import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-extrabold">Página no encontrada</h1>
      <p className="mt-3 text-neutral-700 dark:text-neutral-300">La página que buscas no existe o cambió de dirección.</p>
      <Link href="/" className="mt-6 inline-block rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 dark:bg-blue-600">
        Ir al redimensionador
      </Link>
    </div>
  );
}
