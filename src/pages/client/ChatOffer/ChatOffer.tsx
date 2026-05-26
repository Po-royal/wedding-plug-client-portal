import { LiveChat } from '../../../features/bookings/LiveChat';
import { Header } from '../shared/ScreenHeader';

const ChatOffer = () => {
  return (
    <section className="wp-screen">
      <Header title="MC Gara B" back />
      <div className="wp-page">
        <LiveChat channelId="mc-gara-b-offer" />
      </div>
    </section>
  );
};

export default ChatOffer;

