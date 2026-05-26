import VendorProfileFrame from './VendorProfileFrame';

const VendorProfilePortfolio = () => {
  return (
    <VendorProfileFrame activeTab="Portfolio">
      <div className="wp-gallery">
        {Array.from({ length: 9 }, (_, index) => <div key={index} />)}
      </div>
    </VendorProfileFrame>
  );
};

export default VendorProfilePortfolio;
