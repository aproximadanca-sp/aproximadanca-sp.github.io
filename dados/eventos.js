// Base de eventos de dança — gerada a partir dos perfis monitorados no Instagram.
// Carregado como <script> para o app funcionar abrindo o index.html direto (sem servidor).
// Campos: id, titulo, data (AAAA-MM-DD), dataFim?, hora?, horaFim?, estilos[], tipo (baile|aula|show|congresso|workshop|festa|curso),
//         local, endereco, preco?, perfil, url, obs?, recorrente? { diaSemana: 0-6 (0=domingo), ate: 'AAAA-MM-DD' }
// Destaque pago (opcional): destaque: { inicio: 'AAAA-MM-DD', fim: 'AAAA-MM-DD', cliente: '<handle = perfil>',
//         contrato: '<código do contrato>', plano: 'teste-gratis'|'pago', peso: 1 }
//         Só vale se cliente === perfil e hoje estiver entre inicio e fim. O id do evento NÃO pode mudar.

window.ATUALIZADO_EM = '2026-12-05T10:00:00-03:00';

window.PERFIS = [
  { handle: 'baladasmystica', nome: 'Baladas Mystica', status: 'ok' },
  { handle: 'vivimystica', nome: 'Vivi Mystica', status: 'ok' },
  { handle: 'solumoficial', nome: 'Solum Escola de Dança', status: 'ok' },
  { handle: 'spaco3descoladedanca', nome: 'Spaço 3D', status: 'ok' },
  { handle: 'villacountry', nome: 'Villa Country', status: 'ok', obs: 'Funciona qui, sex, sáb e dom a partir das 20h' },
  { handle: 'espacohedone', nome: 'Espaço Hedonê', status: 'ok' },
  { handle: 'remelexobrasilorig', nome: 'Remelexo Brasil', status: 'ok' },
  { handle: 'narniazouk', nome: 'Nárnia Zouk', status: 'ok', obs: 'Projeto social gratuito de prática de Zouk' },
];

// Locais: telefone (só o que o próprio perfil divulga), dica de como chegar (só quando o post informa) e site.
const MYSTICA = { local: 'Território da Dança', endereco: 'Av. Vereador José Diniz, 285 – Santo Amaro, São Paulo/SP',
  telefone: '(11) 94216-6556', whatsapp: '5511942166556' };
const SOLUM = { local: 'Solum Escola de Dança', endereco: 'Rua da Consolação, 1741 – São Paulo/SP',
  telefone: '(11) 98138-0273', whatsapp: '5511981380273', comoChegar: 'Cerca de 10 minutos a pé das estações Paulista ou Consolação do metrô.', site: 'https://www.solum.com.br' };
const SPACO = { local: 'Spaço 3D', endereco: 'Rua Quirino dos Santos, 242 – Barra Funda, São Paulo/SP',
  telefone: '(11) 99920-2555', whatsapp: '5511999202555', comoChegar: 'Próximo ao metrô Barra Funda.' };
const VILLA = { local: 'Villa Country', endereco: 'Av. Francisco Matarazzo, 774 – Barra Funda, São Paulo/SP',
  site: 'https://www.villacountry.com.br', comoChegar: 'Ingressos pelo site do Villa Country ou Ticket360. Abre qui a dom a partir das 20h.' };
const HEDONE = { local: 'Espaço Hedonê', endereco: 'Rua Marechal Deodoro, 2364 – Centro, São Bernardo do Campo/SP',
  telefone: '(11) 97418-4750', whatsapp: '5511974184750' };
const REMELEXO = { local: 'Remelexo Brasil', endereco: 'Rua Ferreira de Araújo, 1076 – Pinheiros, São Paulo/SP',
  telefone: '(11) 96493-2327', whatsapp: '5511964932327', site: 'https://www.remelexobrasil.com.br' };
const REMELEXO_AULAS = { ...REMELEXO, telefone: '(11) 94082-7879', whatsapp: '5511940827879', comoChegar: 'Próximo ao SESC Pinheiros.', site: 'https://remelexobrasil.com.br/aulas/' };
const CCSP = { local: 'Centro Cultural São Paulo (CCSP)', endereco: 'Rua Vergueiro, 1000 – Paraíso, São Paulo/SP',
  comoChegar: 'No corredor da dança do CCSP.', site: 'https://linktr.ee/Narniazouk' };
const IG = 'https://www.instagram.com';

window.EVENTOS = [
  // ── Mystica ─────────────────────────────────────────────
  { id: 'mystica-2026-12-05', titulo: 'Balada Mystica — The Best Lovesongs', data: '2026-12-05', hora: '23:00', horaFim: '04:30',
    estilos: ['Zouk', 'Lambada', 'Kizomba'], tipo: 'baile', ...MYSTICA, preco: 'R$ 35 (membros do grupo) · R$ 40 (lista)',
    perfil: 'baladasmystica', url: IG + '/baladasmystica/p/DgizfXcsxIN/',
    obs: '2 pistas: Aquário (Zouk BR, acústicas, lovesongs) e Lounge (Lambada, Kizomba). Limitado a 150 pessoas. A edição de domingo 06/12 à tarde foi CANCELADA e passou para este sábado.' },
  { id: 'mystica-2026-12-12', titulo: 'Mystica Zouk — Festa Branca & Dourada', data: '2026-12-12', hora: '22:30', horaFim: '04:30',
    estilos: ['Zouk'], tipo: 'baile', ...MYSTICA, perfil: 'baladasmystica', url: IG + '/baladasmystica/p/Dgdl8NiuLjj/',
    obs: 'Aniversariantes com VIP e champagne. Reservas: (11) 94216-6556.' },
  { id: 'extase-2026-12-26', titulo: 'Festa Êxtase — Zouks & 100% Bachata', data: '2026-12-26',
    estilos: ['Zouk', 'Bachata'], tipo: 'baile', ...MYSTICA, perfil: 'baladasmystica', url: IG + '/extasezoukbachatas/reel/DgdnqakPb0B/',
    obs: 'By Mystica Zouk. Zouk e Bachata em pistas diferentes. Save the date (horário ainda não divulgado).' },

  // ── Solum ───────────────────────────────────────────────
  { id: 'solum-salsa-2026-12-05', hora: '18:00', horaFim: '19:00', titulo: 'Aula especial de Salsa', data: '2026-12-05', estilos: ['Salsa'], tipo: 'aula', ...SOLUM,
    preco: 'R$ 40 (PIX)', perfil: 'solumoficial', url: IG + '/solumoficial/p/DgilKVvBJUq/', obs: 'Horário lido no flyer do post.' },
  { id: 'solum-vanera-2026-12-05', hora: '18:00', horaFim: '19:00', titulo: 'Aula de Vanera para iniciantes', data: '2026-12-05', estilos: ['Vanera', 'Sertanejo'], tipo: 'aula', ...SOLUM,
    preco: 'R$ 40', perfil: 'solumoficial', url: IG + '/solumoficial/p/Dgc1z_4BOMq/', obs: 'Horário lido no flyer do post.' },
  { id: 'solum-stiletto-2026-12-05', hora: '18:00', horaFim: '19:00', titulo: 'Aula especial de Stiletto com Lucas Marialva', data: '2026-12-05', estilos: ['Stiletto'], tipo: 'aula', ...SOLUM,
    preco: 'R$ 40', perfil: 'solumoficial', url: IG + '/solumoficial/p/Dgdw0RKhKRP/', obs: 'Horário lido no flyer do post.' },
  { id: 'solum-sertanejo-2026-12-06', titulo: 'Domingueira Sertanejo — última do ano', data: '2026-12-06', estilos: ['Sertanejo', 'Vanera'], tipo: 'baile', ...SOLUM,
    preco: 'R$ 35 até 04/12 · R$ 45 depois (só na porta) · Combo 06/12 + 19/12 por R$ 54,90', perfil: 'solumoficial', url: IG + '/solumoficial/p/DgaQE5_hZOm/' },
  { id: 'solum-gafieira-2026-12-06', titulo: 'Intensivo de Samba de Gafieira', data: '2026-12-06', hora: '18:00', horaFim: '21:00',
    estilos: ['Samba de Gafieira'], tipo: 'curso', ...SOLUM, recorrente: { diaSemana: 0, ate: '2026-12-20' },
    perfil: 'solumoficial', url: IG + '/solumoficial/p/DgcoKdMhXMk/', obs: 'Domingos até 20/12 (curso intensivo — comece no 1º domingo). Horário lido no flyer. Informações: (11) 98138-0273.' },
  { id: 'solum-samba-2026-12-05', titulo: 'Aula de Samba (data única)', data: '2026-12-05', hora: '20:00', horaFim: '21:00',
    estilos: ['Samba'], tipo: 'aula', ...SOLUM, preco: 'R$ 40 (PIX pix@solum.com.br)', perfil: 'solumoficial', url: IG + '/solumoficial/p/DggPwqLBZDa/',
    obs: 'Data e horário lidos no flyer do post.' },
  { id: 'solum-supersabado-2026-12-19', titulo: 'Especial Super Sábado — último do ano', data: '2026-12-19', estilos: ['Dança de Salão'], tipo: 'baile', ...SOLUM,
    perfil: 'solumoficial', url: IG + '/solumoficial/p/DgaQE5_hZOm/', obs: 'Citado no combo da Domingueira; detalhes ainda não divulgados.' },

  // ── Spaço 3D ────────────────────────────────────────────
  { id: 'spaco-segunda-absoluta', titulo: 'Segunda Absoluta — Lambada com David & Deywylla', data: '2026-12-07', hora: '18:30', horaFim: '21:00',
    estilos: ['Lambada'], tipo: 'aula', ...SPACO, perfil: 'spaco3descoladedanca', url: IG + '/spaco3descoladedanca/p/DgFYKNlCg7U/',
    recorrente: { diaSemana: 1, ate: '2027-02-28' }, obs: 'Toda segunda. Iniciantes 18h30–19h30 · Intermediários 19h30–21h.' },
  { id: 'spaco-lamba-workshops-2026-12-17', titulo: 'Workshops de Lambada — Gilson Damasco e convidados + Baile', data: '2026-12-17', hora: '17:00', horaFim: '05:00',
    estilos: ['Lambada'], tipo: 'workshop', ...SPACO,
    preco: '1º lote (até 05/12): 5 workshops R$ 120 · + festa R$ 150 | 2º lote: R$ 150 / R$ 180 | Só festa: R$ 30 / 40 / 50',
    perfil: 'spaco3descoladedanca', url: IG + '/spaco3descoladedanca/p/Dgaqpd9iKcv/', obs: 'Workshops 17h–23h, baile 23h–5h. Com Jeferson & Kaylane. Inscrições: (11) 99920-2555.' },
  { id: 'spaco-zouk-virada-2026-12-26', titulo: 'Zouk da Virada — Noite do Branco', data: '2026-12-26', hora: '22:00', horaFim: '05:00',
    estilos: ['Zouk'], tipo: 'baile', ...SPACO, preco: 'Antecipado R$ 30 (até 23/12) · No dia R$ 40 · Na porta R$ 50',
    perfil: 'spaco3descoladedanca', url: IG + '/spaco3descoladedanca/p/DgdanRCCiqB/', obs: 'Última festa do ano. Vá de branco.' },
  { id: 'izc-2027', titulo: 'IZC 2027 — International Zouk Congress', data: '2027-01-12', dataFim: '2027-01-18',
    estilos: ['Zouk'], tipo: 'congresso', ...SPACO, local: 'Spaço 3D + Club Homs', endereco: 'Spaço 3D (Rua Quirino dos Santos, 242 – Barra Funda) e Club Homs – São Paulo/SP',
    preco: 'Pacotes de 4 ou 7 festas — 1º lote com 100 vagas', perfil: 'spaco3descoladedanca', url: IG + '/izc_congress/p/Dgip50HBYvt/',
    obs: '7 festas, 5 temáticas. Spaço 3D nos dias 12, 13 e 18; Club Homs de 14 a 17. DJs Bidu, Zé do Lago, Lari; Fly & Sofia (China).' },
  { id: 'lambafest-masterclass-2027', titulo: 'Masterclass Followers — Lambafest 2027', data: '2027-01-20',
    estilos: ['Lambada'], tipo: 'workshop', ...SPACO, preco: '1º lote disponível', perfil: 'spaco3descoladedanca', url: IG + '/lambafestcongress/p/DgcwW1hRIRx/',
    obs: '6 aulas exclusivas com artistas internacionais. Vagas limitadas.' },
  { id: 'lambafest-2027', titulo: 'Lambafest 2027', data: '2027-01-21', dataFim: '2027-01-25',
    estilos: ['Lambada'], tipo: 'congresso', ...SPACO, perfil: 'spaco3descoladedanca', url: IG + '/lambafestcongress/p/DgdXykjgu8X/',
    obs: '5 dias de aulas, 5 festas, Jack and Jill LWDC e torneio de pista. Inscrições: (11) 99920-2555.' },

  // ── Villa Country ───────────────────────────────────────
  { id: 'villa-matheus-kauan-2026-12-17', titulo: 'Matheus & Kauan', data: '2026-12-17', estilos: ['Sertanejo'], tipo: 'show', ...VILLA,
    preco: 'Ingressos no site do Villa / Ticket360', perfil: 'villacountry', url: IG + '/villacountry/p/DgiOeEwoP_5/' },
  { id: 'villa-festa-branco-2026-12-20', titulo: 'Festa do Branco — Léo Foguete', data: '2026-12-20', estilos: ['Sertanejo', 'Forró'], tipo: 'show', ...VILLA,
    preco: 'Ingressos no site do Villa / Ticket360', perfil: 'villacountry', url: IG + '/villacountry/p/Dgii5cqm-SA/', obs: 'Vá de branco.' },
  { id: 'villa-red-fox-2027-01-08', titulo: 'Festival Country — Red Fox', data: '2027-01-08', estilos: ['Country', 'Sertanejo'], tipo: 'show', ...VILLA,
    perfil: 'villacountry', url: IG + '/villacountry/reel/DgdnHSQvTfu/' },
  { id: 'villa-gino-geno-2027-01-20', titulo: 'Gino & Geno — gravação de DVD', data: '2027-01-20', estilos: ['Sertanejo'], tipo: 'show', ...VILLA,
    perfil: 'villacountry', url: IG + '/oficial.ginoegeno/p/DgfdFy0h1uN/' },
  { id: 'villa-erikka-2027-01-21', titulo: 'Erikka Rodrigues — show com mesas e cadeiras', data: '2027-01-21', estilos: ['Sertanejo'], tipo: 'show', ...VILLA,
    perfil: 'villacountry', url: IG + '/villacountry/reel/DggEkU9BBak/', obs: 'Formato inédito, sentado.' },
  { id: 'villa-lucylla-2027-02-18', titulo: 'Lucylla & Luciana', data: '2027-02-18', estilos: ['Sertanejo'], tipo: 'show', ...VILLA,
    perfil: 'villacountry', url: IG + '/villacountry/reel/DgdZkQExjYj/' },

  // ── Espaço Hedonê ───────────────────────────────────────
  { id: 'hedone-aulao-lambada-2026-12-05', titulo: 'Aulão de Lambada do zero — Jeferson & Kaylane', data: '2026-12-05', hora: '10:00', horaFim: '12:00',
    estilos: ['Lambada'], tipo: 'aula', ...HEDONE, preco: 'Individual R$ 35 · Casal R$ 60', perfil: 'espacohedone', url: IG + '/espacohedone/p/Df2EzM3RQOB/',
    obs: 'Só 10 casais. Inscrição comentando "EU QUERO" no post ou pelo WhatsApp (11) 97418-4750.' },
  { id: 'hedone-festa-firma-2026-12-06', titulo: 'Festa da Firma 2026 — Festa do Branco', data: '2026-12-06', hora: '13:00', horaFim: '19:00',
    estilos: ['Samba', 'Pagode', 'Forró', 'Sertanejo', 'Zouk'], tipo: 'festa', ...HEDONE,
    preco: 'Antecipado R$ 20 (até 05/12) · Lista R$ 25 · Portaria R$ 30', perfil: 'espacohedone', url: IG + '/espacohedone/p/DgdXKQkPVJp/',
    obs: 'Sala 1: pagode ao vivo (Grupo Bem Solto, a partir das 16h). Sala 2: DJ Rocha (forró, sertanejo, zouk). Churrasco. Aberto a não alunos.' },
  { id: 'danca-abc-2027', titulo: 'Congresso Dança ABC 2027', data: '2027-05-27', dataFim: '2027-05-30',
    estilos: ['Dança de Salão'], tipo: 'congresso', ...HEDONE, local: 'São Bernardo do Campo (local a divulgar)', endereco: 'São Bernardo do Campo/SP',
    preco: '"Pacote no escuro" (o mais barato) abrindo agora', perfil: 'espacohedone', url: IG + '/dancaabc/reel/DgiA93Ao1Jr/' },

  // ── Remelexo Brasil ─────────────────────────────────────
  { id: 'remelexo-2026-12-04', titulo: 'Tiziu do Araripe + Baile dos Ratos', data: '2026-12-04', hora: '22:00',
    estilos: ['Forró'], tipo: 'baile', ...REMELEXO, preco: 'Sympla ou portaria', perfil: 'remelexobrasilorig', url: IG + '/remelexobrasilorig/reel/DgfWK8VBKwp/',
    obs: 'Forró pé de serra 100% no vinil. Maiores de 18.' },
  { id: 'remelexo-2026-12-05', titulo: 'Diego Oliveira + DJ Robson', data: '2026-12-05', estilos: ['Forró'], tipo: 'baile', ...REMELEXO,
    preco: 'Ingresso antecipado no link da bio', perfil: 'remelexobrasilorig', url: IG + '/remelexobrasilorig/reel/DgfWznfsrx-/' },
  { id: 'remelexo-32anos-2026-12-06', titulo: 'Remelexo 32 anos — aniversário', data: '2026-12-06', hora: '15:00', horaFim: '00:00',
    estilos: ['Forró'], tipo: 'baile', ...REMELEXO, preco: 'Portaria: inteira R$ 110 · meia R$ 55 (ou Sympla)',
    perfil: 'remelexobrasilorig', url: IG + '/remelexobrasilorig/p/DgiOp13J3Gf/',
    obs: '16h Dois Dobrado · 17h30 Nando do Acordeon · 19h Trio Dona Zefa · 20h30 BaiãoClub · 22h Cleber Gonzaga. DJ Robson e Baile dos Ratos nos intervalos.' },
  { id: 'remelexo-dia-forro-2026-12-13', titulo: 'Dia Internacional do Forró', data: '2026-12-13', hora: '17:00', horaFim: '00:00',
    estilos: ['Forró'], tipo: 'baile', ...REMELEXO, preco: 'Ingresso antecipado no link da bio', perfil: 'remelexobrasilorig', url: IG + '/remelexobrasilorig/p/DgIiTuGth55/',
    obs: 'Super show + Bastião e Baile dos Ratos.' },
  { id: 'remelexo-fim-de-ano-2026-12-23', titulo: 'Tradicional Festa de Final de Ano', data: '2026-12-23',
    estilos: ['Forró'], tipo: 'baile', ...REMELEXO, preco: 'Ingresso antecipado no link da bio', perfil: 'remelexobrasilorig', url: IG + '/remelexobrasilorig/p/DgKVZQThKG4/',
    obs: 'Atrações estão no flyer do post.' },

  // ── Nárnia Zouk ─────────────────────────────────────────
  { id: 'narnia-segunda', titulo: 'Nárnia Zouk — prática gratuita de Zouk', data: '2026-12-07', hora: '18:00', horaFim: '21:50',
    estilos: ['Zouk'], tipo: 'baile', ...CCSP, preco: 'Gratuito', perfil: 'narniazouk', url: IG + '/narniazouk/p/Df4nsmVhppU/',
    recorrente: { diaSemana: 1, ate: '2027-02-28' },
    obs: 'Toda segunda. Projeto social de prática (não é aula). Não precisa ter nível de dança nem levar par.' },

  // ── Aulas regulares (grade semanal) ────────────────────
  { id: 'solum-aula-salsa-seg', titulo: 'Salsa iniciante — turma regular', data: '2026-12-04', hora: '20:10', estilos: ['Salsa'], tipo: 'aula', ...SOLUM,
    perfil: 'solumoficial', url: 'https://www.solum.com.br', recorrente: { diaSemana: 1, ate: '2027-02-28' },
    preco: 'Consulte no WhatsApp (11) 98138-0273', obs: 'Turma regular para iniciantes, iniciada em nov/dez — confirme se ainda aceita alunos.' },
  { id: 'solum-aula-forro-ter', titulo: 'Forró iniciante — turma regular', data: '2026-12-04', hora: '19:00', estilos: ['Forró'], tipo: 'aula', ...SOLUM,
    perfil: 'solumoficial', url: 'https://www.solum.com.br', recorrente: { diaSemana: 2, ate: '2027-02-28' },
    preco: 'Consulte no WhatsApp (11) 98138-0273', obs: 'Turma regular para iniciantes, iniciada em nov/dez — confirme se ainda aceita alunos.' },
  { id: 'solum-aula-forroroots-ter', titulo: 'Forró Roots iniciante — turma regular', data: '2026-12-04', hora: '20:10', estilos: ['Forró'], tipo: 'aula', ...SOLUM,
    perfil: 'solumoficial', url: 'https://www.solum.com.br', recorrente: { diaSemana: 2, ate: '2027-02-28' },
    preco: 'Consulte no WhatsApp (11) 98138-0273', obs: 'Turma regular para iniciantes, iniciada em nov/dez — confirme se ainda aceita alunos.' },
  { id: 'solum-aula-zouk-ter', titulo: 'Zouk iniciante — turma regular', data: '2026-12-04', hora: '20:10', estilos: ['Zouk'], tipo: 'aula', ...SOLUM,
    perfil: 'solumoficial', url: 'https://www.solum.com.br', recorrente: { diaSemana: 2, ate: '2027-02-28' },
    preco: 'Consulte no WhatsApp (11) 98138-0273', obs: 'Turma regular para iniciantes, iniciada em nov/dez — confirme se ainda aceita alunos.' },
  { id: 'solum-aula-vanera-qua', titulo: 'Vanera iniciante — turma regular', data: '2026-12-04', hora: '20:10', estilos: ['Vanera', 'Sertanejo'], tipo: 'aula', ...SOLUM,
    perfil: 'solumoficial', url: 'https://www.solum.com.br', recorrente: { diaSemana: 3, ate: '2027-02-28' },
    preco: 'Consulte no WhatsApp (11) 98138-0273', obs: 'Turma regular para iniciantes, iniciada em nov/dez — confirme se ainda aceita alunos.' },
  { id: 'solum-aula-gafieira-qui', titulo: 'Samba de Gafieira iniciante — turma regular', data: '2026-12-04', hora: '19:00', estilos: ['Samba de Gafieira'], tipo: 'aula', ...SOLUM,
    perfil: 'solumoficial', url: 'https://www.solum.com.br', recorrente: { diaSemana: 4, ate: '2027-02-28' },
    preco: 'Consulte no WhatsApp (11) 98138-0273', obs: 'Turma regular para iniciantes, iniciada em nov/dez — confirme se ainda aceita alunos.' },
  { id: 'solum-aula-sambarock-qui', titulo: 'Samba Rock iniciante — turma regular', data: '2026-12-04', hora: '20:10', estilos: ['Samba Rock'], tipo: 'aula', ...SOLUM,
    perfil: 'solumoficial', url: 'https://www.solum.com.br', recorrente: { diaSemana: 4, ate: '2027-02-28' },
    preco: 'Consulte no WhatsApp (11) 98138-0273', obs: 'Turma regular para iniciantes, iniciada em nov/dez — confirme se ainda aceita alunos.' },
  { id: 'solum-aula-forro-qui', titulo: 'Forró iniciante — turma regular', data: '2026-12-04', hora: '20:10', estilos: ['Forró'], tipo: 'aula', ...SOLUM,
    perfil: 'solumoficial', url: 'https://www.solum.com.br', recorrente: { diaSemana: 4, ate: '2027-02-28' },
    preco: 'Consulte no WhatsApp (11) 98138-0273', obs: 'Turma regular para iniciantes, iniciada em nov/dez — confirme se ainda aceita alunos.' },
  { id: 'solum-intensivos-dom', titulo: 'Intensivos para iniciantes (Zouk, Forró, Salsa, Bachata, Kizomba, Sertanejo…)', data: '2026-12-06',
    estilos: ['Zouk', 'Forró', 'Salsa', 'Bachata', 'Kizomba', 'Sertanejo', 'Samba de Gafieira'], tipo: 'curso', ...SOLUM,
    perfil: 'solumoficial', url: 'https://www.solum.com.br', recorrente: { diaSemana: 0, ate: '2027-02-28' },
    preco: 'Consulte no WhatsApp (11) 98138-0273',
    obs: '3 aulas de 3 horas cada, aos domingos ou sábados. Também há Piseiro, Gafieira e Tango (consulte a disponibilidade). Aulas particulares sob consulta.' },
  { id: 'remelexo-aulas', titulo: 'Aulas de Forró Pé de Serra e Roots — níveis 1 a 4', data: '2026-12-04',
    estilos: ['Forró'], tipo: 'aula', ...REMELEXO_AULAS, perfil: 'remelexobrasilorig', url: 'https://remelexobrasil.com.br/aulas/',
    semData: true, preco: 'Créditos via 1plim.com.br — avulsa ou pacotes de 4, 8, 12 ou 16 aulas',
    obs: 'Com o Prof. Claudio Santos (Buiu). Iniciante do zero: procure o professor do Nível 1. Os dias e horários não estão no site — pergunte no WhatsApp. Também há workshops e aulas particulares.' },

  // ── Bailes novos (site da Solum) ────────────────────────
  { id: 'solum-forrozeiros-2026-12-12', titulo: 'Baile dos Forrozeiros', data: '2026-12-12', estilos: ['Forró'], tipo: 'baile', ...SOLUM,
    preco: 'Antecipado pelo site ou PIX pix@solum.com.br', perfil: 'solumoficial', url: 'https://www.solum.com.br' },
  { id: 'solum-domingueira-zouk-2026-12-13', titulo: 'Domingueira Zouk', data: '2026-12-13', estilos: ['Zouk'], tipo: 'baile', ...SOLUM,
    preco: 'Antecipado pelo site ou PIX pix@solum.com.br', perfil: 'solumoficial', url: 'https://www.solum.com.br' },
  { id: 'solum-zouk-day-2027', titulo: 'Zouk Day Congress', data: '2027-10-30', estilos: ['Zouk'], tipo: 'congresso', ...SOLUM,
    perfil: 'solumoficial', url: 'https://www.solum.com.br' },
];
