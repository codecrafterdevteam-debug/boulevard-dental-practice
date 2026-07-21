export const CLINIC_NAME = "Boulevard Dental Practice";
export const PHONE = "+92 321 8429294";
export const PHONE_TEL = "+923218429294";
export const PHONE_SECONDARY = "+92 300 8406164";
export const PHONE_SECONDARY_TEL = "+923008406164";
export const WHATSAPP = "923218429294";
export const EMAIL = "boulevardental@yahoo.com";
export const EMAIL_MAILTO = "mailto:boulevardental@yahoo.com";
export const ADDRESS_LINE = "46 Main Gulberg Road, Main Gulberg, Lahore";
export const FACEBOOK_URL = "https://www.facebook.com/boulevardental/";
export const INSTAGRAM_URL = "#";
export const MAPS_EMBED =
  "https://www.google.com/maps?q=" +
  encodeURIComponent("Boulevard Dental Practice, 46 Main Gulberg Road, Main Gulberg, Lahore, Pakistan") +
  "&output=embed";

export const DISPLAY_FONT = "'Fraunces', ui-serif, Georgia, serif";
export const BODY_FONT = "'Inter', system-ui, sans-serif";
export const MONO_FONT = "'IBM Plex Mono', ui-monospace, monospace";

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
