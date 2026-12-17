import { Link } from 'react-router-dom';
import { routes } from '../../../app/routes';
import { Container } from './HomePage.style';

export function HomePage() {
  return (
    <Container>
      <h1>Libera Aí</h1>
      <p>Simule, solicite e acompanhe seu crédito em um só lugar.</p>
      <nav>
        {routes
          .filter((r) => r.path !== '/')
          .map((r) => (
            <Link key={r.path} to={r.path}>
              {r.label}
            </Link>
          ))}
      </nav>
    </Container>
  );
}
