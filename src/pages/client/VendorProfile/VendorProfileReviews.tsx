import VendorProfileFrame from './VendorProfileFrame';

const VendorProfileReviews = () => {
  return (
    <VendorProfileFrame activeTab="Reviews">
      <div className="wp-review">
        <b>Jeff & Grace <span style={{ color: '#c97857' }}>Star 4.8</span></b>
        <p>Reliable, creative and quick to respond through the whole planning process.</p>
        <b>Chloe <span style={{ color: '#c97857' }}>Star 4.9</span></b>
        <p>The team delivered clean photos and a well coordinated setup.</p>
      </div>
    </VendorProfileFrame>
  );
};

export default VendorProfileReviews;
