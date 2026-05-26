import VendorProfileFrame from './VendorProfileFrame';

const VendorProfileFaqs = () => {
  return (
    <VendorProfileFrame activeTab="FAQs">
      <div className="wp-faq">
        <b>What is your price range?</b>
        <p>Packages start from TZS 350,000 depending on scope.</p>
        <b>Do you provide equipment?</b>
        <p>Yes, equipment can be included in selected packages.</p>
      </div>
    </VendorProfileFrame>
  );
};

export default VendorProfileFaqs;
