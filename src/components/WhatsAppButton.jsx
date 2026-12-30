import Button from "./ui/Button";
import WhatsAppIcon from "./WhatsAppIcon";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  return (
    <Button as="a" href="https://wa.me/923063005212" target="_blank"
      rel="noopener noreferrer" variant="whatsapp" size="icon"
      className="wa-float-btn" aria-label="Chat on WhatsApp" id="wa-floating-toggle">
      <WhatsAppIcon />
    </Button>
  );
}
