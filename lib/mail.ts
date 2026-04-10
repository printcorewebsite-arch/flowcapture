import { render } from "@react-email/render";
import { Resend } from "resend";
import { LeadConfirmationEmail } from "@/emails/lead-confirmation";
import { OwnerNotificationEmail } from "@/emails/owner-notification";
import { getEmailConfig } from "@/lib/env";

const emailConfig = getEmailConfig();
const resend = emailConfig.apiKey ? new Resend(emailConfig.apiKey) : null;

export async function sendLeadConfirmationEmail(email: string, formTitle: string) {
  if (!resend) return false;

  try {
    const result = await resend.emails.send({
      from: emailConfig.from,
      to: email,
      subject: `Votre demande pour ${formTitle} a bien ete envoyee`,
      html: await render(LeadConfirmationEmail({ formTitle })),
    });
    if (result.error) {
      throw new Error(result.error.message);
    }
    console.log("Lead confirmation email sent", { email, id: result.data?.id ?? null });
    return true;
  } catch (error) {
    console.error("Lead confirmation email failed", error);
    return false;
  }
}

export async function sendOwnerNotificationEmail(email: string, formTitle: string, leadName?: string | null) {
  if (!resend) return false;

  try {
    const result = await resend.emails.send({
      from: emailConfig.from,
      to: email,
      subject: `Nouveau lead recu via ${formTitle}`,
      html: await render(OwnerNotificationEmail({ formTitle, leadName })),
    });
    if (result.error) {
      throw new Error(result.error.message);
    }
    console.log("Owner notification email sent", { email, id: result.data?.id ?? null });
    return true;
  } catch (error) {
    console.error("Owner notification email failed", error);
    return false;
  }
}
