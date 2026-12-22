// Site-wide settings. Change these in one place.
export const BRAND = "රුක්මන් පලිහපිටිය";
export const BRAND_EN = "Rukman Palihapitiya";
// Port 8001 serves the LMS site whatever host name is used, so follow the host this page was opened on.
export const LMS_URL = import.meta.env.VITE_LMS_URL || `${window.location.protocol}//${window.location.hostname}:8001`;
export const LINKS = {
  batches: `${LMS_URL}/lms/batches`,
  login: `${LMS_URL}/login`,
  app: `${LMS_URL}/lms`,
};
export const MAIN_WHATSAPP = "0716 222 154";
export const PHONES = ["0772 628 478", "0716 222 154", "0775 640 566"];

// "0716 222 154" -> "94716222154"
export const waNumber = (n) => "94" + n.replace(/\D/g, "").replace(/^0/, "");
export const telLink = (n) => "tel:+" + waNumber(n);
// WhatsApp link with the registration message already filled in.
export const waLink = (code, number = MAIN_WHATSAPP, lang = "si") => {
  const en = lang === "en";
  const text = code
    ? en ? `${code}\nName: \nAddress: ` : `${code}\nනම: \nලිපිනය: `
    : en ? "Hello, I would like to know more about the classes." : "ආයුබෝවන්, පන්ති ගැන විස්තර දැනගන්න කැමතියි.";
  return `https://wa.me/${waNumber(number)}?text=${encodeURIComponent(text)}`;
};
