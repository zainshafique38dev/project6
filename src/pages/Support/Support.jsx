import DashboardLayout from '../../components/DashboardLayout';
import SupportCard from './components/SupportCard';
import ContactCard from './components/ContactCard';
import { IoMdMail } from 'react-icons/io';
import { AiTwotoneMessage } from 'react-icons/ai';
const Support = () => {
  return (
    <DashboardLayout>
      <Stack spacing="5rem">
        <SupportCard icon={IoMdMail} leftComponent={<ContactCard />} title="Contact Us" text="Have a question or need assistance? Reach out to our support team via email at" />

      <SupportCard icon={AiTwotoneMessage} leftComponent={
        <InfoCard inverted={true}
          imgUrl="/grid_bg.svg"
          text="Learn more about Loans Keep your Bitcoin access its value without selling it"
          tagText="Contact" />
      } 
      title="Live Chat" text="Dont have time to wait for the answer? Chat with us now." />
      </Stack>
    </DashboardLayout>
  )
}

export default Support