import { FaBullseye } from 'react-icons/fa';
import DashboardLayout from '../../components/DashboardLayout';
import PortfolioSection from './components/PortfolioSection';
import PriceSection from './components/PriceSection';
const Dashboard = ({ }) => {
  return (
    <DashboardLayout title="Dashboard">
      <Grid gridTemplateColumns={{
        base: "repeat(1, 1fr)",
        xl: "repeat(2, 1fr)",}} gap="6">
        <GridItem colSpan={{
          base: 1,
          xl: 2,
        }}>
          <PortfolioSection />
        </GridItem>
        <GridItem colSpan={1}>
          <PriceSection />
        </GridItem>
        <GridItem colSpan={1}>
          <Transactions />
        </GridItem>
         <GridItem colSpan={1}>

          <InfoCard imgUrl="/dot_bg.svg"
          text="Learn more about Loans Keep your Bitcoin access its value without selling it"
          tagText="Loan"
          inverted={false}
          />
        </GridItem>
        <GridItem colSpan={1}>
          <InfoCard
          inverted={true}
          imgUrl="/grid_bg.svg"
          text="Learn more about Loans Keep your Bitcoin access its value without selling it"
          tagText="Contact"
          />
        </GridItem>
      </Grid>
    </DashboardLayout>
  );
};

export default Dashboard;