import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAnalytics } from "@/hooks/use-analytics";

export default function WhatsAppButton() {
  const { trackClick } = useAnalytics();

  const handleWhatsAppClick = () => {
    trackClick('whatsapp_contact', {
      source: 'floating_button',
      page: window.location.pathname
    });
    
    // Open WhatsApp with pre-filled message
    const message = encodeURIComponent(
      "Hi! I'm interested in learning more about E. Wells Realty investment opportunities."
    );
    const phoneNumber = "447700900123"; // Demo number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Button
        onClick={handleWhatsAppClick}
        className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
        title="Contact us on WhatsApp"
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </Button>
    </div>
  );
}