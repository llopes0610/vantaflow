export default function Privacidade() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />

      <div className="relative mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Política de Privacidade
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          Última atualização: <b>[coloque a data]</b>
        </p>

        <div className="prose prose-slate mt-8 max-w-none">
          <p>
            Esta Política de Privacidade descreve como a <b>VANTAFLOW SUITE LTDA</b> (“nós”) coleta, usa e
            protege dados pessoais quando você acessa o site e/ou utiliza nossos serviços relacionados ao
            <b> VantaFlow Suite</b> e ao <b>Partner Program</b>.
          </p>

          <h2>1. Quais dados coletamos</h2>
          <ul>
            <li>
              <b>Dados de cadastro/contato</b>: nome, e-mail, telefone/WhatsApp, cidade/UF (quando fornecidos).
            </li>
            <li>
              <b>Dados de compra</b>: informações necessárias para processar pagamentos (geralmente processadas pelo
              provedor de pagamento; não armazenamos dados completos de cartão).
            </li>
            <li>
              <b>Dados de navegação</b>: endereço IP, páginas acessadas, data/hora, dispositivo/navegador, cookies e
              eventos de interação (para analytics e melhoria do produto).
            </li>
            <li>
              <b>Suporte</b>: mensagens enviadas via WhatsApp, e-mail ou formulários.
            </li>
          </ul>

          <h2>2. Para que usamos os dados</h2>
          <ul>
            <li>Fornecer acesso ao conteúdo, materiais e funcionalidades do Partner Program.</li>
            <li>Processar pagamentos e liberar acesso (quando aplicável).</li>
            <li>Enviar comunicações de suporte, onboarding e atualizações do produto.</li>
            <li>Melhorar performance, segurança e experiência do site.</li>
            <li>Prevenir fraudes e abusos.</li>
          </ul>

          <h2>3. Base legal (LGPD)</h2>
          <p>
            Tratamos dados pessoais com fundamento em: <b>execução de contrato</b> (para fornecer o serviço),
            <b> legítimo interesse</b> (melhorias, segurança e prevenção a fraude), e <b>consentimento</b> quando
            aplicável (ex.: comunicações de marketing, cookies não essenciais).
          </p>

          <h2>4. Cookies e tecnologias similares</h2>
          <p>
            Utilizamos cookies para funcionamento do site, métricas (analytics) e personalização. Você pode gerenciar
            cookies nas configurações do seu navegador. Alguns recursos podem não funcionar corretamente se cookies
            forem desativados.
          </p>

          <h2>5. Compartilhamento de dados</h2>
          <p>
            Podemos compartilhar dados com <b>prestadores de serviços</b> essenciais para operação, por exemplo:
            hospedagem, analytics, e provedor de pagamentos. Esses parceiros tratam dados conforme suas próprias
            políticas e contratos de proteção.
          </p>
          <p>
            Também podemos compartilhar dados se exigido por lei, ordem judicial ou para proteger direitos, segurança
            e integridade do serviço.
          </p>

          <h2>6. Armazenamento e segurança</h2>
          <p>
            Adotamos medidas técnicas e organizacionais para proteger dados contra acesso não autorizado, alteração,
            divulgação ou destruição. Nenhum sistema é 100% seguro, mas buscamos boas práticas de mercado.
          </p>

          <h2>7. Retenção</h2>
          <p>
            Mantemos dados pelo tempo necessário para cumprir finalidades descritas nesta política, obrigações legais,
            e exercício regular de direitos. Após esse período, os dados podem ser excluídos ou anonimizados.
          </p>

          <h2>8. Direitos do titular</h2>
          <p>
            Você pode solicitar: confirmação de tratamento, acesso, correção, portabilidade, anonimização, bloqueio,
            exclusão e informações sobre compartilhamento, conforme LGPD.
          </p>

          <h2>9. Contato do encarregado/canal de privacidade</h2>
          <p>
            Para solicitações sobre privacidade, fale conosco:
            <br />
            <b>E-mail:</b> contato@vantaflow.com.br
            <br />
            <b>WhatsApp:</b> +5511987079347
          </p>

          <h2>10. Alterações desta política</h2>
          <p>
            Podemos atualizar esta Política periodicamente. Quando houver mudanças relevantes, atualizaremos a data no
            topo desta página.
          </p>
        </div>
      </div>
    </div>
  );
}
