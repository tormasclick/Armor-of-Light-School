const WHATSAPP_NUMBER = "254743085711";

export const getWhatsAppUrl = (message?: string) => {
  const defaultMessage = "Hello Armor of Light School, I would like to learn more about your programs.";
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
};

export const getProgramWhatsAppUrl = (programName: string) => {
  const message = `Hello Armor of Light School, I am interested in the ${programName} program. Please share more details.`;
  return getWhatsAppUrl(message);
};

export const PHONE_NUMBER = "0743 085711";
export const PHONE_LINK = "tel:+254743085711";
