import { Body, Container, Head, Html, Preview, Section, Text } from "@react-email/components";

export function LeadConfirmationEmail({ formTitle }: { formTitle: string }) {
  return (
    <Html>
      <Head />
      <Preview>Votre demande a bien ete envoyee</Preview>
      <Body style={{ backgroundColor: "#f8f5ef", fontFamily: "Arial, sans-serif" }}>
        <Container style={{ margin: "40px auto", background: "#ffffff", padding: "32px", borderRadius: "20px" }}>
          <Section>
            <Text style={{ fontSize: "24px", fontWeight: "700", color: "#0f172a" }}>Votre demande est bien enregistree.</Text>
            <Text style={{ color: "#475569", lineHeight: "1.6" }}>
              Merci d avoir complete le formulaire {formTitle}. Nous revenons vers vous rapidement avec la suite.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
