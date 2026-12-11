import Confetti from "./components/Confetti";

// Regenera a página em segundo plano (ISR) no máximo a cada 60s, em vez de
// consultar a API do TabNews a cada requisição.
export const revalidate = 60;

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&page=1&per_page=1`,
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(3000),
      },
    );
    if (!response.ok) return null;
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalContents = await getTotalContents();

  return (
    <main
      style={{
        maxWidth: 640,
        margin: "0 auto",
        padding: "64px 16px",
        fontFamily: "system-ui, sans-serif",
        textAlign: "center",
      }}
    >
      <Confetti />
      <h1>Página quebrada</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p>
        {totalContents !== null ? (
          <>
            Total de conteúdos publicados no TabNews:{" "}
            <strong>{totalContents.toLocaleString("pt-BR")}</strong>
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos publicados no TabNews."
        )}
      </p>
      <p>
        <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
          Acesse o site oficial do TabNews
        </a>
      </p>
    </main>
  );
}
