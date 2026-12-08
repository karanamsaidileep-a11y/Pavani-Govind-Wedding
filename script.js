// Replace the number below with the family's WhatsApp number, including country code.
// Example for India: 919876543210 (do not include + or spaces).
const familyWhatsAppNumber = "";
const wishesMessage = "Congratulations Pavani and Govinda Sai! Wishing you both a lifetime of love, happiness and togetherness.";

const wishesLink = document.getElementById("whatsappLink");
if (familyWhatsAppNumber.trim()) {
  wishesLink.href = `https://wa.me/${familyWhatsAppNumber.trim()}?text=${encodeURIComponent(wishesMessage)}`;
} else {
  wishesLink.href = `https://wa.me/?text=${encodeURIComponent(wishesMessage)}`;
}
