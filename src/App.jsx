import { Aside } from './Components/Aside';
import { Container } from './Components/Container';
import { Main } from './Components/Main';
import { SearchInput } from './Components/SearchInput';
import { Typography } from './Components/Typography';
import { DailyBudget } from './Components/DailyBudget';
import { SavingStatus } from './Components/SavingStatus';
import { Transactions } from './Components/Transactions';
import { Accounts } from './Components/Accounts';

import Card from './Components/Card';

import styles from './app.module.css';

function App() {
  return (
    <Container>
      <Aside />
      <Main>
        <div className={styles.container}>
          <SearchInput />
          <div>
            <Typography variant="h1">Olá, Lucas!</Typography>
            <Typography variant="body">Veja como estão suas finanças hoje!</Typography>
          </div>
          <section className={styles.grid}>
            <Card>
              <Card.Header>Orçamento Disponivel</Card.Header>
              <Card.Body>
                <DailyBudget value={250} />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Progresso da meta financeira</Card.Header>
              <Card.Body>
                <SavingStatus percent={40} />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Movimentação financeira</Card.Header>
              <Card.Body>
                <Transactions />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Minhas contas</Card.Header>
              <Card.Body>
                <Accounts />
              </Card.Body>
            </Card>
          </section>
        </div>
      </Main>
    </Container>
  );
}

export default App;
