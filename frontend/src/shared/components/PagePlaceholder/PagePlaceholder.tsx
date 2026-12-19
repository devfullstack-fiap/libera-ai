import { Container } from "./PagePlaceholder.style";

interface PagePlaceholderProps {
  title: string;
}

export function PagePlaceholder({ title }: PagePlaceholderProps) {
  return (
    <Container>
      <h1>{title}</h1>
      <p>Página em construção.</p>
    </Container>
  );
}
