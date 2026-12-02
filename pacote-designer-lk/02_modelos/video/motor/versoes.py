"""LK · definição das versões (segmentos de narração e cenas).
Texto enviado à voz usa grafia fonética ("éle cá", "píxel"); a legenda converte de volta.
"""
SEG = {
    'm1': 'Sua empresa fatura mais de vinte e cinco mil reais por mês.',
    'm2': 'Mas você sabe… quanto custa conquistar um cliente?',
    'm3': 'Porque clique e contato… não são clientes.',
    'm4': 'Na éle cá, a gente não só coloca campanha no ar. A gente pensa na operação inteira.',
    'm5': 'Estratégia e campanhas. Pixel e rastreamento. Dados que mostram o que realmente funciona. Funil e qualificação de leads.',
    'm6': 'E suporte… ao seu comercial, para aproveitar melhor cada oportunidade.',
    'm7': 'Não é um fornecedor de anúncios. É um parceiro para o seu crescimento.',
    'm8': 'Fatura acima de vinte e cinco mil por mês? Solicite sua avaliação estratégica.',
    'l3': 'Investir em anúncios é importante. Mas receber cliques e contatos… não significa que o seu negócio está crescendo.',
    'l4': 'Aqui na éle cá Performance Digital, a gente não é a agência que só coloca campanha no ar. A gente pensa na operação… inteira.',
    'l5': 'Começa pela estratégia. Depois, o tráfego pago, com inteligência de dados, para entender o que realmente gera oportunidade.',
    'l6': 'Pixel, rastreamento, funis… e qualificação dos leads.',
    'l8': 'Você não precisa de alguém que só gerencie anúncios. Precisa de um parceiro que entenda o seu negócio… e cresça junto com você.',
    'l9': 'Se a sua empresa fatura mais de vinte e cinco mil por mês e está pronta para profissionalizar o marketing, solicite uma avaliação estratégica.',
    'l10': 'éle cá Performance Digital.',
    # ── Ciclo 02 · Black Friday (roteiro v2 aprovado) + CTA formulário (também usado no refinamento do Vídeo 01)
    'b1': 'A Black Friday está chegando. Quem está cuidando da estratégia da sua empresa?',
    'b2': 'Enquanto algumas empresas já têm campanhas, ofertas e rastreamento prontos… outras vão improvisar na última semana.',
    'b3': 'E improviso, na Black Friday, custa caro: anúncio às pressas, contato sem resposta… e verba gasta sem saber o que voltou.',
    'b4': 'Um cliente da LK investiu cerca de três mil reais em anúncios… e faturou mais de quatorze mil e quinhentos.',
    'b5': 'Com estratégia, Pixel, dados… e acompanhamento de perto.',
    'b6': 'A LK pode ser o time de marketing da sua empresa nessa Black Friday.',
    'b4c': 'Quando a operação é estruturada, cada anúncio é rastreado… e você sabe exatamente o que cada real investido trouxe de volta.',
    'cta': 'Se a sua empresa fatura acima de vinte e cinco mil por mês, preencha o formulário abaixo. Nosso time comercial fala com você por mensagem.',
}
# pausa (s) APÓS cada segmento, por versão; cenas: (tipo, [segmentos])
VERSOES = {
    'principal': dict(seq=[('m1', .45), ('m2', .55), ('m3', .35), ('m4', .5), ('m5', .25), ('m6', .55), ('m7', .6), ('m8', .3)],
                      cenas=[('hook1', ['m1']), ('hook2', ['m2']), ('dor', ['m3']), ('oper', ['m4']), ('stack', ['m5', 'm6']),
                             ('parc', ['m7']), ('cta', ['m8'])], logo=2.6),
    'aprofundada': dict(seq=[('m1', .6), ('m2', .9), ('l3', .9), ('l4', 1.0), ('l5', .7), ('l6', .9), ('m6', 1.1), ('l8', 1.1), ('l9', .8), ('l10', .2)],
                        cenas=[('hook1', ['m1']), ('hook2', ['m2']), ('dor', ['l3']), ('oper', ['l4']), ('flow', ['l5']), ('panels', ['l6']),
                               ('comercial', ['m6']), ('parc', ['l8']), ('cta', ['l9'])], logo=3.2, logo_seg='l10'),
    'corte30': dict(seq=[('m1', .6), ('m2', 1.0), ('m4', 1.15), ('m7', 1.25), ('m8', .4)],
                    cenas=[('hook1', ['m1']), ('hook2', ['m2']), ('oper', ['m4']), ('parc', ['m7']), ('cta', ['m8'])], logo=3.6),
}

# ── Ciclo 02 (motor v2: engine2.html)
VERSOES['c01v2'] = dict(seq=[('m1', .55), ('m2', .6), ('m3', 1.15), ('m4', .55), ('m5', .35), ('m6', .6), ('m7', .8), ('cta', .35)],
                        cenas=[('hook1', ['m1']), ('hook2', ['m2']), ('dor', ['m3']), ('oper', ['m4']), ('journey', ['m5', 'm6']),
                               ('parc', ['m7']), ('cta2', ['cta'])], logo=2.8)
# versão com resultado do cliente arquivada como 'bf_resultado' (aguarda período + autorização)
VERSOES['bf_resultado'] = None
VERSOES['bf'] = dict(seq=[('b1', .55), ('b2', .5), ('b3', .6), ('b4c', .7), ('b5', .45), ('b6', .7), ('cta', .35)],
                     cenas=[('bhook', ['b1']), ('bctx', ['b2']), ('btens', ['b3']), ('bproofc', ['b4c']), ('bcomo', ['b5']),
                            ('bresp', ['b6']), ('cta2', ['cta'])], logo=2.8)

# ── LK-009 · "Por trás do print" (roteiro definitivo aprovado em 15/11/2026 + ajuste "ROAS registrado")
SEG.update({
    'p1': 'Print de resultado… todo mundo mostra. O que quase ninguém mostra… é o que está por trás dele.',
    'p2': 'Porque tem muita empresa investindo em anúncio todo mês… e seguindo sem saber o que realmente gera venda.',
    'p3': 'Este é o painel de vendas real de um cliente da LK.',
    'p3b': 'Cerca de três mil reais investidos em anúncios… e mais de catorze mil e quinhentos reais de faturamento, no mesmo período registrado no painel.',
    'p3c': 'Um ROAS registrado de quatro vírgula oitenta e cinco.',
    'p4': 'Agora, o que está por trás desse painel: estratégia, Pixel e rastreamento, campanhas otimizadas com dados, funil, qualificação… e suporte ao comercial.',
    'p5': 'Não é sorte. Nem um anúncio isolado. É operação.',
})
VERSOES['lk009'] = dict(seq=[('p1', .4), ('p2', .45), ('p3', .3), ('p3b', .35), ('p3c', .8), ('p4', .45), ('p5', .6), ('cta', .35)],
                        cenas=[('phook', ['p1']), ('pdor', ['p2']), ('pprova', ['p3', 'p3b', 'p3c']), ('pback', ['p4']),
                               ('pdif', ['p5']), ('cta2', ['cta'])], logo=2.8)

# ── Reel de alcance · "R$ 25 mil" (28/11/2026)
SEG.update({
    'r1': 'Se sua empresa já fatura vinte e cinco mil reais por mês, talvez o problema não seja falta de clientes.',
    'r2': 'Talvez você esteja tentando aumentar as vendas, quando na verdade ainda não consegue transformar aquisição em um processo previsível.',
    'r3': 'Você investe em marketing, recebe contatos, mas não sabe exatamente quais campanhas trazem oportunidades reais, quantos leads viram clientes ou quanto precisa investir para crescer.',
    'r4': 'Marketing não é simplesmente atrair pessoas. É construir um processo que conecte aquisição, qualificação e vendas.',
    'r5': 'Se você quer crescer sem depender apenas de indicações ou de tentativas, acompanha a LK. Aqui falamos sobre crescimento de negócios na prática.',
})
VERSOES['reel25'] = dict(seq=[('r1', .22), ('r2', .25), ('r3', .3), ('r4', .3), ('r5', .15)],
                         cenas=[('rhook', ['r1']), ('rquebra', ['r2']), ('rfluxo', ['r3']), ('rproc', ['r4']), ('rcta', ['r5'])], logo=1.7)

# ── Reel "O problema não é falta de leads" (01/12/2026)
SEG.update({
    'k1': 'Talvez sua empresa não precise de mais leads.',
    'k2': 'Se você recebe contatos, mas não consegue transformar esses contatos em clientes, aumentar o investimento em anúncios pode não resolver.',
    'k3': 'Antes de aumentar o orçamento, você precisa entender três coisas: se está atraindo o público certo, se o atendimento está respondendo rápido e se existe um processo de acompanhamento.',
    'k4': 'Porque marketing não termina quando alguém clica no anúncio. É ali que uma oportunidade começa.',
    'k5': 'Se você é empresário e quer entender melhor o que realmente faz seu marketing gerar vendas, acompanha a LK.',
})
VERSOES['reelleads'] = dict(seq=[('k1', .2), ('k2', .25), ('k3', .3), ('k4', .3), ('k5', .15)],
                            cenas=[('khook', ['k1']), ('kquebra', ['k2']), ('kedu', ['k3']), ('kclique', ['k4']), ('kcta', ['k5'])], logo=1.8)

# ── Reel HQ "O empresário que queria mais leads" (02/12/2026)
SEG.update({
    'h1': 'Esse empresário só tinha um pedido: queria mais leads.',
    'h2': 'Até que os contatos começaram a chegar… e ele não conseguia acompanhar.',
    'h3': 'Alguns ficaram sem resposta. Outros esperaram demais. E oportunidades começaram a se perder.',
    'h4': 'Porque não adianta apenas atrair pessoas. Sua empresa também precisa estar preparada para transformar oportunidades em vendas.',
    'h5': 'Antes de buscar mais leads, talvez você precise olhar para o que acontece depois que eles chegam. Siga a éle cá Performance Digital.',
})
FONETICO = {'h5'}  # segmentos em que 'éle cá' vai para a voz (LK lido em português)
VERSOES['reelhq'] = dict(seq=[('h1', .45), ('h2', .45), ('h3', .5), ('h4', .45), ('h5', .2)],
                         cenas=[('hq1', ['h1']), ('hq2', ['h2']), ('hq3', ['h3']), ('hq4', ['h4']), ('hq5', ['h5'])], logo=1.8)

# ── Reel HQ "Por que algumas marcas são impossíveis de esquecer?" (02/12/2026)
SEG.update({
    'g1': 'Existe um motivo pelo qual você reconhece algumas marcas antes mesmo de ler o nome delas.',
    'g2': 'Às vezes, basta uma cor, um formato, uma embalagem ou até uma frase para sua mente identificar uma empresa.',
    'g3': 'Isso acontece porque as marcas constroem reconhecimento ao longo do tempo. Identidade visual, comunicação consistente e experiências que fazem o consumidor lembrar de você.',
    'g4': 'No meio de tantas empresas disputando espaço, ser visto é importante. Mas ser lembrado pode fazer toda a diferença.',
    'g5': 'Sua marca está apenas aparecendo ou está construindo reconhecimento? Siga a éle cá Performance Digital para entender mais sobre marketing e crescimento.',
})
FONETICO = FONETICO | {'g5'}
VERSOES['reelmarca'] = dict(seq=[('g1', .4), ('g2', .4), ('g3', .45), ('g4', .45), ('g5', .2)],
                            cenas=[('mk1', ['g1']), ('mk2', ['g2']), ('mk3', ['g3']), ('mk4', ['g4']), ('mk5', ['g5'])], logo=1.8)
