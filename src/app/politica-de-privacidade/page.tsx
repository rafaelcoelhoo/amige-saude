import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { InstitutionalShell } from "@/components/institutional/InstitutionalShell";
import s from "@/components/institutional/institutional.module.css";
import { association } from "@/content/site";

export const metadata: Metadata = pageMetadata({ title: "Política de Privacidade", path: "/politica-de-privacidade/" });

export default function Page() {
  return (
    <InstitutionalShell title="Política de Privacidade">
      <div className={s.legal}>
        <section aria-labelledby="objeto-ambito">
          <h2 id="objeto-ambito">Artigo 1.º — Objeto e âmbito</h2>
          <p>
            Esta política explica como a Associação de Medicina Intensiva Gaia Espinho (AMIGE) trata dados pessoais
            na utilização do seu site, nos contactos com a associação, nas candidaturas a sócio e na participação
            nas suas atividades, comprometendo-se a proteger a privacidade, segurança e confidencialidade dos
            mesmo, em ambiente online ou por outras vias.
          </p>
        </section>

        <section aria-labelledby="responsavel">
          <h2 id="responsavel">Artigo 2.º — Responsável pelo tratamento</h2>
          <p>
            A AMIGE é a entidade responsável pela recolha e tratamento dos dados pessoas. A sede estatutária
            situa-se no Serviço de Medicina Intensiva Polivalente da ULSGE, Rua Conceição Fernandes, s/n,
            4434-502 Vila Nova de Gaia. Para questões de privacidade, contacte{" "}
            <a href={`mailto:${association.email}`}>{association.email}</a>.
          </p>
        </section>

        <section aria-labelledby="aceitacao-atualizacoes">
          <h2 id="aceitacao-atualizacoes">Artigo 3.º — Aceitação e atualizações da política</h2>
          <p>
            A utilização da página da AMIGE implica a aceitação dos termos desta Política de Privacidade. A AMIGE
            atualiza esta política quando houver alterações nos tratamentos descritos ou no enquadramento
            aplicável. A versão em vigor fica disponível nesta página.
          </p>
        </section>

        <section aria-labelledby="dados-navegacao">
          <h2 id="dados-navegacao">Artigo 4.º — Dados recolhidos de navegação</h2>
          <p>
            Durante a navegação no site da AMIGE, podem ser registadas informações técnicas sobre o acesso, como o
            endereço IP, o fornecedor de serviços de internet, o navegador utilizado, a duração da visita e as
            páginas consultadas.
          </p>
        </section>

        <section aria-labelledby="conservacao">
          <h2 id="conservacao">Artigo 5.º — Conservação dos dados</h2>
          <p>
            A AMIGE conserva os dados pessoais pelo tempo necessário às finalidades indicadas nesta política.
            Quando a lei exigir um prazo de conservação mais longo, a AMIGE conserva os dados durante esse prazo.
          </p>
        </section>

        <section aria-labelledby="enquadramento-legal">
          <h2 id="enquadramento-legal">Artigo 6.º — Enquadramento legal</h2>
          <p>
            A AMIGE trata os dados pessoais de acordo com o Regulamento Geral sobre a Proteção de Dados (RGPD),
            aprovado pelo Regulamento (UE) 2016/679, e com a Lei n.º 58/2019, de 8 de agosto, que assegura a sua
            aplicação em Portugal.
          </p>
        </section>

        <section aria-labelledby="admissao-associados">
          <h2 id="admissao-associados">Artigo 7.º — Recolha na admissão de associados</h2>
          <p>
            Ao apresentar uma candidatura a sócio, o candidato deve fornecer os dados pessoais necessários para que
            a AMIGE confirme a sua identidade.
          </p>
        </section>

        <section aria-labelledby="finalidades">
          <h2 id="finalidades">Artigo 8.º — Finalidades do tratamento</h2>
          <p>Os dados poderão ser utilizados para:</p>
          <ul>
            <li>Transmitir informações e divulgar atividades científicas a desenvolver pela AMIGE;</li>
            <li>Enviar comunicações decorrentes dos direitos e obrigações enquanto associado.</li>
          </ul>
        </section>

        <section aria-labelledby="partilha-terceiros">
          <h2 id="partilha-terceiros">Artigo 9.º — Partilha de dados com terceiros</h2>
          <p>A AMIGE poderá partilhar dados pessoais com:</p>
          <ul>
            <li>Entidades/empresas que executem tarefas no âmbito das finalidades científicas e pedagógicas da AMIGE;</li>
            <li>Entidades subcontratadas que prestem serviços relacionados com os dados recolhidos;</li>
            <li>Autoridades competentes, quando a divulgação for legalmente exigida em processos administrativos ou judiciais.</li>
          </ul>
        </section>

        <section aria-labelledby="obrigacoes-destinatarios">
          <h2 id="obrigacoes-destinatarios">Artigo 10.º — Obrigações dos destinatários e subcontratados</h2>
          <p>
            A AMIGE exige às entidades com quem celebra acordos que tratem os dados pessoais segundo regras de
            privacidade, confidencialidade e segurança equivalentes às aqui previstas.
          </p>
        </section>

        <section aria-labelledby="direitos-titulares">
          <h2 id="direitos-titulares">Artigo 11.º — Direitos dos titulares dos dados</h2>
          <p>
            Nos termos da lei em vigor, os associados e demais titulares têm, designadamente, os seguintes direitos:
          </p>
          <ul>
            <li>Oposição, sem encargos, ao tratamento para fins de informação das atividades da AMIGE;</li>
            <li>Retificação/correção dos dados;</li>
            <li>Direito ao apagamento (&ldquo;direito a ser esquecido&rdquo;);</li>
            <li>Apagamento definitivo dos dados pessoais;</li>
            <li>Portabilidade dos dados.</li>
          </ul>
        </section>

        <section aria-labelledby="ligacoes-terceiros">
          <h2 id="ligacoes-terceiros">Artigo 12.º — Ligações para terceiros</h2>
          <p>
            A página da AMIGE pode conter ligações para páginas de terceiros (incluindo redes sociais) com políticas
            próprias de cookies e de proteção de dados, pelas quais a AMIGE não é responsável.
          </p>
        </section>

        <section aria-labelledby="contactos">
          <h2 id="contactos">Artigo 13.º — Contactos para o exercício de direitos</h2>
          <p>
            Qualquer questão relativa a esta Política ou ao exercício de direitos pode ser dirigida à AMIGE por
            correio eletrónico: <a href={`mailto:${association.email}`}>{association.email}</a>.
          </p>
        </section>
      </div>
    </InstitutionalShell>
  );
}