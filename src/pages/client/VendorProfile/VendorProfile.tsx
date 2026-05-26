import VendorProfileFrame from './VendorProfileFrame';

const VendorProfile = () => {
  return (
    <VendorProfileFrame activeTab="Services">
      {['Bronze', 'Bronze', 'Bronze'].map((item, index) => (
        <div className="wp-service-row" key={`${item}-${index}`}>
          <div>
            <b>{item}</b>
            <div className="wp-list-meta">MC & Music</div>
          </div>
          <b>TZS {index === 0 ? '900,000' : index === 1 ? '600,000' : '450,000'}</b>
        </div>
      ))}
    </VendorProfileFrame>
  );
};

export default VendorProfile;
