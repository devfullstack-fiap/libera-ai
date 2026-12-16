import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { routes } from '../../app/routes';

const Hero = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.md};

  h1 {
    font-size: ${({ theme }) => theme.fonts.sizes.xxl};
    color: ${({ theme }) => theme.colors.primary};
    margin: 0 0 ${({ theme }) => theme.spacing.sm};
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: ${({ theme }) => theme.spacing.sm};
    margin-top: ${({ theme }) => theme.spacing.lg};
  }

  a {
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
    border-radius: ${({ theme }) => theme.radii.md};
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.surface};
    text-decoration: none;
  }
`;

export function HomePage() {
  return (
    <Hero>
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
    </Hero>
  );
}
