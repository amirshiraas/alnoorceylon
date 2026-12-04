import { useEffect, useRef, useState } from "react";

export default function DonationModal({
  categories,
  isOpen,
  onClose,
  selectedCategory,
}) {
  const [formKey, setFormKey] = useState(0);
  const amountRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    amountRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const category = String(formData.get("category"));
    const email = String(formData.get("email"));
    const amount = String(formData.get("amount"));
    const currency = String(formData.get("currency"));
    const body = `Project: ${category}\nAmount: ${currency} ${amount}\nEmail: ${email}\n\nI would like to make this donation. Please contact me with payment details.`;

    window.location.href = `mailto:info@alnoorceylon.org?subject=${encodeURIComponent(
      `Donation pledge - ${category}`,
    )}&body=${encodeURIComponent(body)}`;
    window.alert(
      `Thank you for your donation!\n\nProject: ${category}\nAmount: ${currency} ${amount}\nEmail: ${email}\n\nWe will contact you shortly to complete the donation process.`,
    );
    setFormKey((key) => key + 1);
    onClose();
  }

  return (
    <div
      id="donationModal"
      className={`donation-modal${isOpen ? " active" : ""}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-hidden={!isOpen}
    >
      <div
        className="donation-modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="donationTitle"
      >
        <div className="donation-modal-header">
          <h2 id="donationTitle">Make a Donation</h2>
          <button
            type="button"
            className="donation-modal-close"
            aria-label="Close"
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        <form
          key={`${formKey}-${selectedCategory}`}
          className="donation-form"
          onSubmit={handleSubmit}
        >
          <div className="donation-form-group">
            <label htmlFor="donationCategory">Select Project Category *</label>
            <select
              id="donationCategory"
              name="category"
              defaultValue={selectedCategory}
              required
            >
              <option value="">-- Select a project --</option>
              {categories.map((category) => (
                <option value={category.title} key={category.key}>
                  {category.title}
                </option>
              ))}
            </select>
          </div>
          <div className="donation-form-group">
            <label htmlFor="donationEmail">Your Email *</label>
            <input
              type="email"
              id="donationEmail"
              name="email"
              placeholder="your.email@example.com"
              required
            />
          </div>
          <div className="donation-form-group">
            <label htmlFor="donationAmount">Donation Amount *</label>
            <div className="currency-amount-group">
              <input
                ref={amountRef}
                type="number"
                id="donationAmount"
                name="amount"
                placeholder="0.00"
                min="0"
                step="0.01"
                required
              />
              <select id="donationCurrency" name="currency" required>
                <option value="USD">USD ($)</option>
                <option value="LKR">LKR (Rs)</option>
              </select>
            </div>
          </div>
          <button type="submit" className="donation-submit-btn">
            Donate Now
          </button>
          <p className="donation-form-note">
            * Required fields. We will contact you to complete the donation
            process.
          </p>
        </form>
      </div>
    </div>
  );
}
