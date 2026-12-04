import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

const title = "Política de Privacidade — Império: Da Garagem à Bolsa";
const CONTACT = "Wanderson@companyscheng.com";
const UPDATED_PT = "4 de dezembro de 2026";
const UPDATED_EN = "4 December 2026";

export const Route = createFileRoute("/imperio/privacy")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content:
          "Política de privacidade do jogo Império: Da Garagem à Bolsa (iOS), de Wanderson Scheng.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.companyscheng.com/imperio/privacy" }],
  }),
  component: ImperioPrivacyPage,
});

function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-bold text-foreground">{heading}</h2>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  );
}

function Mail() {
  return (
    <a href={`mailto:${CONTACT}`} className="text-primary hover:underline">
      {CONTACT}
    </a>
  );
}

function ExtLink({ href }: { href: string }) {
  return (
    <a href={href} className="text-primary hover:underline" rel="noopener noreferrer">
      {href}
    </a>
  );
}

function ImperioPrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-3xl font-extrabold tracking-tight">
        Política de Privacidade — Império: Da Garagem à Bolsa
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">Última atualização: {UPDATED_PT}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Proprietário e responsável pelo jogo: Wanderson Scheng · Contacto: <Mail />
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        <a href="#en" className="text-primary hover:underline">
          English version below
        </a>
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <Section heading="1. Resumo">
          <ul className="list-disc space-y-1 pl-5">
            <li>O jogo não pede registo, nome real, e-mail, telefone nem localização.</li>
            <li>
              O seu progresso (a partida) fica guardado só no seu dispositivo. Nós não recebemos
              esse ficheiro — não temos servidores.
            </li>
            <li>
              O jogo é gratuito e mostra vídeos de anúncio opcionais: só vê um vídeo se tocar em
              «Ver vídeo» para ganhar um prémio dentro do jogo. Não há anúncios forçados.
            </li>
            <li>
              Esses vídeos vêm do Google AdMob, que pode usar alguns dados do dispositivo para
              mostrar e medir anúncios, como explicado abaixo.
            </li>
          </ul>
        </Section>

        <Section heading="2. Dados que o próprio jogo usa">
          <p>
            O jogo guarda no dispositivo apenas o necessário para funcionar: a partida, as
            preferências (som, idioma, gráficos) e contadores do jogo (por exemplo, quantos vídeos
            já viu hoje, para respeitar os limites diários). Esses dados não saem do dispositivo e
            não são enviados para nós.
          </p>
          <p>
            Os nomes que escreve no jogo (o seu nome de fundador e o nome da empresa) ficam só no
            dispositivo. Se usar «Exportar partida», o ficheiro vai para onde escolher (AirDrop,
            Ficheiros, Mensagens…); nós não recebemos nada.
          </p>
        </Section>

        <Section heading="3. Anúncios (Google AdMob)">
          <p>
            Para manter o jogo gratuito, usamos o Google AdMob (Google). Quando a aplicação abre e
            quando pede um vídeo, o SDK do Google pode recolher e usar, por exemplo:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              o identificador de publicidade do dispositivo (IDFA), só se o permitir — ver ponto 4;
            </li>
            <li>
              informação técnica: modelo do dispositivo, versão do sistema, idioma, endereço IP
              (usado para estimar o país/região), desempenho e falhas dos anúncios;
            </li>
            <li>interações com o anúncio (se o vídeo foi visto, se houve toque).</li>
          </ul>
          <p>
            O Google usa esses dados para mostrar anúncios, medir resultados, evitar fraude e, se o
            permitir, personalizar anúncios. Saiba mais em{" "}
            <ExtLink href="https://policies.google.com/technologies/partner-sites" /> e{" "}
            <ExtLink href="https://policies.google.com/privacy" />.
          </p>
          <p>Não vendemos dados pessoais e não temos acesso a dados que o identifiquem.</p>
        </Section>

        <Section heading="4. Pedido de rastreamento da Apple (ATT)">
          <p>
            No iPhone, a aplicação pergunta se permite o «rastreamento» (janela da Apple). Se
            permitir, o Google pode usar o IDFA para mostrar anúncios mais ligados aos seus
            interesses. Se pedir para não rastrear, o jogo funciona da mesma forma e os vídeos
            continuam disponíveis; os anúncios apenas ficam menos personalizados. Pode mudar isto a
            qualquer momento em Definições › Privacidade e segurança › Rastreamento.
          </p>
        </Section>

        <Section heading="5. Europa, Reino Unido e Suíça (RGPD / consentimento)">
          <p>
            Nestas regiões, a aplicação mostra antes uma janela de consentimento do Google (User
            Messaging Platform), onde pode consentir, não consentir ou gerir opções. Se não
            consentir, os anúncios não são personalizados. Base legal: o seu consentimento (para
            anúncios personalizados e para guardar/ler informação no dispositivo) e o interesse
            legítimo para segurança e prevenção de fraude, tal como indicado na janela do Google.
          </p>
          <p>
            Noutros países, como no Brasil (LGPD), valem os mesmos princípios: pode recusar o
            rastreamento e continuar a jogar normalmente.
          </p>
        </Section>

        <Section heading="6. Crianças">
          <p>
            O jogo não se destina a crianças com menos de 13 anos e não recolhe, intencionalmente,
            dados de crianças. Se acredita que uma criança nos enviou dados, contacte <Mail />.
          </p>
        </Section>

        <Section heading="7. Compras dentro da aplicação">
          <p>
            Atualmente o jogo não tem compras. Se no futuro existirem (por exemplo «Remover
            anúncios»), o pagamento será feito pela Apple; não recebemos dados do seu cartão. Esta
            política será atualizada antes disso.
          </p>
        </Section>

        <Section heading="8. Os seus direitos">
          <p>
            Pode pedir informação, correção ou eliminação de dados. Como não guardamos dados
            pessoais seus: para apagar o progresso do jogo, apague a aplicação (ou use «Começar do
            zero»); para dados de anúncios, use as opções de privacidade do Google (
            <ExtLink href="https://myadcenter.google.com" />) e o ajuste de Rastreamento do iPhone.
            Dúvidas: <Mail />.
          </p>
        </Section>

        <Section heading="9. Alterações a esta política">
          <p>
            Se esta política mudar, a data no topo é atualizada e a nova versão fica neste mesmo
            endereço.
          </p>
        </Section>

        <hr className="my-10 border-border" />

        <h2 id="en" className="text-2xl font-extrabold tracking-tight text-foreground">
          Privacy Policy — Império: Da Garagem à Bolsa
        </h2>
        <p>
          Last updated: {UPDATED_EN} · Owner: Wanderson Scheng · Contact: <Mail />
        </p>

        <Section heading="1. Summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>No sign-up. We do not ask for your real name, e-mail, phone or location.</li>
            <li>
              Your progress is stored only on your device. We never receive it — we have no servers.
            </li>
            <li>
              The game is free and shows optional rewarded video ads: you only see a video if you
              tap “Watch video” to earn an in-game reward. There are no forced ads.
            </li>
            <li>
              Videos are served by Google AdMob, which may use some device data to show and measure
              ads, as described below.
            </li>
          </ul>
        </Section>

        <Section heading="2. Data the game itself uses">
          <p>
            The game stores on your device only what it needs to work: your save, preferences
            (sound, language, graphics) and game counters (for example how many videos you watched
            today, to enforce daily limits). This data never leaves your device. Names you type in
            the game stay on your device. If you use “Export save”, the file goes wherever you
            choose; we receive nothing.
          </p>
        </Section>

        <Section heading="3. Advertising (Google AdMob)">
          <p>
            To keep the game free we use Google AdMob. When the app opens and when you request a
            video, Google’s SDK may collect and use the device advertising identifier (IDFA, only if
            you allow it — see section 4), technical information (device model, OS version,
            language, IP address used to estimate country/region, ad performance and crashes) and ad
            interactions. Google uses this to serve and measure ads, prevent fraud and, if you allow
            it, personalise ads. Learn more at{" "}
            <ExtLink href="https://policies.google.com/technologies/partner-sites" /> and{" "}
            <ExtLink href="https://policies.google.com/privacy" />. We do not sell personal data and
            have no access to data that identifies you.
          </p>
        </Section>

        <Section heading="4. Apple App Tracking Transparency">
          <p>
            On iPhone the app asks whether you allow tracking. If you allow it, Google may use the
            IDFA for more relevant ads; if you ask not to be tracked, the game works exactly the
            same and videos remain available, only less personalised. You can change this anytime in
            Settings › Privacy &amp; Security › Tracking.
          </p>
        </Section>

        <Section heading="5. EEA, UK and Switzerland (GDPR / consent)">
          <p>
            In these regions the app first shows Google’s consent form (User Messaging Platform),
            where you can consent, refuse or manage options. If you refuse, ads are not
            personalised. Legal basis: your consent (for personalised ads and storing/reading
            information on the device) and legitimate interest for security and fraud prevention, as
            stated in Google’s form.
          </p>
        </Section>

        <Section heading="6. Children">
          <p>
            The game is not directed at children under 13 and does not knowingly collect children’s
            data. If you believe a child has sent us data, contact <Mail />.
          </p>
        </Section>

        <Section heading="7. In-app purchases">
          <p>
            The game currently has no purchases. If added in the future, payment will be handled by
            Apple and we will not receive your card details. This policy will be updated first.
          </p>
        </Section>

        <Section heading="8. Your rights">
          <p>
            You may request information, correction or deletion. Since we hold no personal data
            about you: delete the app (or use “Start over”) to erase your progress; use Google’s
            privacy options (<ExtLink href="https://myadcenter.google.com" />) and the iPhone
            Tracking setting for ad data. Questions: <Mail />.
          </p>
        </Section>

        <Section heading="9. Changes">
          <p>
            If this policy changes, the date at the top will be updated and the new version will
            stay at this address.
          </p>
        </Section>

        <p className="pt-4 text-xs">
          © {new Date().getFullYear()} Wanderson Scheng. Todos os direitos reservados / All rights
          reserved.
        </p>
      </div>
    </div>
  );
}
