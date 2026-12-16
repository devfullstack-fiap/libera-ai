import styled from 'styled-components';

const Wrapper = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.md};

  h1 {
    color: ${({ theme }) => theme.colors.primary};
    font-size: ${({ theme }) => theme.fonts.sizes.xl};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.lg};
  }
`;

interface Props {
  title: string;
}

export function PagePlaceholder({ title }: Props) {
  return (
    <Wrapper>
      <h1>{title}</h1>
      <p>Página em construção.</p>
    </Wrapper>
  );
}
