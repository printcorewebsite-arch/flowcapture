import { Body, Container, Head, Html, Preview, Section, Text } from "@react-email/components";

export function OwnerNotificationEmail({
  formTitle,
  leadName,
}: {
  formTitle: string;
  leadName?: string | null;
}) {
  return (
    <Html>
      <Head />
      <Preview>Nouveau lead recu</Preview>
      <Body style={{ backgroundColor: "#f8f5ef", fontFamily: "Arial, sans-serif" }}>
        <Container style={{ margin: "40px auto", background: "#ffffff", padding: "32px", borderRadius: "20px" }}>
          <Section>
            <Text style={{ fontSize: "24px", fontWeight: "700", color: "#0f172a" }}>Nouveau lead via {formTitle}</Text>
            <Text style={{ color: "#475569", lineHeight: "1.6" }}>
              {leadName ? `${leadName} vient de soumettre le formulaire.` : "Une nouvelle soumission vient d arriver."}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
