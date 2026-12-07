export type MenuItem = {
  name: string;
  description?: string;
  price?: string;
  priceNote?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  intro?: string;
  items: MenuItem[];
};

/** Conteúdo baseado no cardápio oficial (PDF Osteria Preá). */
export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "entradas",
    label: "Entradas",
    items: [
      {
        name: "Bruschetta",
        description: "3 fatias de pão rústico, tomate, parmesão e manjericão",
        price: "R$ 32",
      },
      {
        name: "Bruschetta Parma",
        description: "3 fatias de pão rústico, azeitonas, mussarela e parma",
        price: "R$ 47",
      },
      {
        name: "Presunto cru e búfala",
        description: "Fatias de presunto cru, mussarela de búfala, salada e tomate",
        price: "R$ 80",
      },
      {
        name: "Tábua de frios e queijos",
        description: "3 tipos de queijos, 3 embutidos premium e azeitonas",
        price: "R$ 164",
      },
      {
        name: "Camarão à milanesa",
        description: "Camarão sem casca empanado no ovo e farinha panko",
        price: "R$ 65",
      },
      {
        name: "Camarão alho e óleo",
        description: "Camarão com casca refogado",
        price: "R$ 80",
      },
      {
        name: "Burrata com pesto",
        description: "Burrata fresca, tomate, manjericão e molho pesto",
        price: "R$ 61",
      },
      {
        name: "Polvo com batatas",
        description: "Polvo picado com batata",
        price: "R$ 63",
      },
      {
        name: "Ceviche de salmão",
        description: "Salmão fresco, rúcula, manga, tomate e pão",
        price: "R$ 76",
      },
      {
        name: "Isca de peixe",
        description: "Filé de peixe em tiras à milanesa com cebolas",
        price: "R$ 63",
      },
      {
        name: "Bolinho de peixe",
        description: "8 unidades",
        price: "R$ 54",
      },
      {
        name: "Batata frita",
        price: "R$ 32",
      },
      {
        name: "Purê de batata",
        price: "R$ 34",
      },
      {
        name: "Legumes grelhados",
        price: "R$ 32",
      },
    ],
  },
  {
    id: "saladas",
    label: "Saladas",
    intro: "Preços meia / inteira quando aplicável.",
    items: [
      {
        name: "Salada Osteria",
        description:
          "Alface, tomate, rúcula, azeitona, cenoura, berinjela, abobrinha, palmito e milho",
        price: "R$ 34 / R$ 50",
      },
      {
        name: "Salada de polvo",
        description: "Alface, tomate, polvo, salsinha, azeite e limão",
        price: "R$ 61 / R$ 105",
      },
      {
        name: "Salada de frango",
        description: "Alface, tomate, frango, salsinha, ovos, cenoura e milho",
        price: "R$ 36 / R$ 56",
      },
      {
        name: "Salada Caprese",
        description: "Tomate, mussarela de búfala, manjericão e azeite",
        price: "R$ 47 / R$ 78",
      },
      {
        name: "Salada do mar",
        description: "Tomate, alface, polvo, camarão e lula",
        price: "R$ 63 / R$ 107",
      },
    ],
  },
  {
    id: "a-modo-mio",
    label: "A modo mio",
    intro: "Monte seu prato: 1 proteína + 1 molho + acompanhamentos.",
    items: [
      { name: "Filé de peixe fresco", price: "R$ 59" },
      { name: "Filé de salmão", price: "R$ 79" },
      { name: "Filé mignon", price: "R$ 69" },
      { name: "Picanha", price: "R$ 78" },
      { name: "Frango", price: "R$ 35" },
      { name: "Chorizo", price: "R$ 64" },
      { name: "Polvo", price: "R$ 63" },
      { name: "Camarão", price: "R$ 69" },
      { name: "Bife de lentilha", price: "R$ 32" },
      {
        name: "Molhos",
        description:
          "Alho e bacon, gorgonzola, belle meunière, chimichurri, provençal, maracujá, alho e óleo, madeira, mostarda, pimenta alecrim, pesto",
        price: "a partir de R$ 6",
      },
      {
        name: "Acompanhamentos",
        description:
          "Massa alho e óleo, purês, legumes, batatas, saladas, arroz, baião, feijão e mais",
        price: "a partir de R$ 6",
      },
    ],
  },
  {
    id: "massas",
    label: "Massas",
    intro: "Importadas e caseiras — porções meia / inteira quando marcado.",
    items: [
      {
        name: "Spaghetti carbonara",
        description: "Bacon, ovos, parmesão, creme de leite e pimenta-do-reino",
        price: "R$ 52 / R$ 94",
      },
      {
        name: "Rigatoni à bolognesa",
        description: "Massa italiana e molho de tomate com carne",
        price: "R$ 57 / R$ 103",
      },
      {
        name: "Rigatoni da Toscana",
        description: "Molho de tomate, carne, alho e linguiça toscana",
        price: "R$ 59 / R$ 107",
      },
      {
        name: "Fusilli ao pesto",
        description: "Manjericão, azeite, alho, parmesão, castanhas e creme",
        price: "R$ 65",
      },
      {
        name: "Spaghetti bufalina",
        description: "Tomate, manjericão e mussarela de búfala",
        price: "R$ 50 / R$ 89",
      },
      {
        name: "Penne aos queijos",
        description: "Molho branco e queijos variados",
        price: "R$ 70",
      },
      {
        name: "Penne Osteria",
        description: "Molho branco, filé em tiras, alho e vinho",
        price: "R$ 71 / R$ 129",
      },
      {
        name: "Fusilli camarão e gorgonzola",
        description: "Molho branco, gorgonzola e camarão sem casca",
        price: "R$ 79 / R$ 135",
      },
      {
        name: "Fusilli ao salmão",
        description: "Creme de leite, salmão chileno e salsinha",
        price: "R$ 79 / R$ 135",
      },
      {
        name: "Linguine Pedra da Sereia",
        description: "Tomate, camarão, polvo, mexilhões e lula",
        price: "R$ 89 / R$ 155",
      },
      {
        name: "Fettuccine camarão",
        description: "Molho branco ou vermelho e camarão",
        price: "R$ 72 / R$ 129",
      },
      {
        name: "Nhoque aos queijos",
        description: "Queijos variados",
        price: "R$ 73",
      },
      {
        name: "Nhoque ao pesto",
        description: "Manjericão, parmesão, azeite e castanha-de-caju",
        price: "R$ 74",
      },
      {
        name: "Lasanha bolonhesa",
        description: "Molho com carne, mussarela, parmesão e molho branco",
        price: "R$ 50",
      },
      {
        name: "Lasanha funghi e berinjela",
        price: "R$ 54",
      },
      {
        name: "Lasanha de caju",
        description:
          "Massa artesanal, carne de caju, molhos branco, vermelho e de caju — premiada no Festival Gastronômico de Cruz",
        price: "R$ 52",
      },
      {
        name: "Talharim Alfredo",
        description: "Molho branco, parmesão e creme de leite",
        price: "R$ 65",
      },
    ],
  },
  {
    id: "risottos",
    label: "Risottos",
    intro: "Porções meia / inteira.",
    items: [
      {
        name: "Risotto toscano",
        description: "Alho, cebola, linguiça toscana, alecrim, vinho tinto e parmesão",
        price: "R$ 65 / R$ 118",
      },
      {
        name: "Risotto da montanha",
        description: "Creme de leite, funghi, vinho tinto e parmesão",
        price: "R$ 74 / R$ 131",
      },
      {
        name: "Risotto aos queijos",
        price: "R$ 80 / R$ 142",
      },
      {
        name: "Risotto vegetariano",
        description: "Tomate, cebola, berinjela, abobrinha, cenoura, pimentão, mel e óleos",
        price: "R$ 65 / R$ 118",
      },
      {
        name: "Risotto terra e mar",
        description: "Camarão, abobrinha, vinho branco e salsinha",
        price: "R$ 79 / R$ 143",
      },
      {
        name: "Risotto salmão",
        description: "Salmão, especiarias, molho branco e vinho branco",
        price: "R$ 83 / R$ 149",
      },
      {
        name: "Risotto camarão e polvo",
        price: "R$ 85 / R$ 153",
      },
      {
        name: "Risotto limone",
        description: "Açafrão, camarão, sumo e raspas de limão siciliano",
        price: "R$ 87 / R$ 156",
      },
      {
        name: "Risotto agridoce",
        description: "Camarão, manjericão, pimentão, mel e vinagre balsâmico",
        price: "R$ 79 / R$ 143",
      },
    ],
  },
  {
    id: "principais",
    label: "Principais",
    items: [
      {
        name: "Parmegiana paulista",
        description: "Carne, frango, peixe ou berinjela — com spaghetti ao molho vermelho",
        price: "R$ 97",
      },
      {
        name: "Parmegiana cearense",
        description: "Carne, frango, peixe ou berinjela — com arroz branco e batata frita",
        price: "R$ 98",
      },
      {
        name: "Grelhada Pedra da Sereia",
        description: "Camarão, peixe, polvo, mexilhões e lula",
        price: "R$ 197",
      },
      {
        name: "Trancho de salmão",
        description: "Salmão do Chile grelhado com creme de maracujá",
        price: "R$ 98",
      },
      {
        name: "Polvo aligot",
        description: "Polvo cozido com purê aligot",
        price: "R$ 105",
      },
      {
        name: "Camarão no abacaxi",
        description: "Camarão sem casca e molho branco servido no abacaxi",
        price: "R$ 93",
      },
      {
        name: "Peixe Acquapazza",
        description: "Filé de robalo, tomatinho, pimenta, vinho branco com spaghetti",
        price: "R$ 97",
      },
      {
        name: "Filé Chateaubriand madeira",
        description: "Corte alto de filé mignon 250g, molho madeira, champignon e purê aligot",
        price: "R$ 198",
      },
      {
        name: "Misto da casa",
        description: "Picanha, filé mignon, linguiça toscana e filé de frango",
        price: "R$ 197",
      },
      {
        name: "Bife de chorizo",
        description: "Com chimichurri",
        price: "R$ 79",
      },
      {
        name: "Frango na chapa",
        description: "Com alecrim",
        price: "R$ 47",
      },
      {
        name: "Velouté de abóbora jerimum com gorgonzola",
        price: "R$ 32",
      },
      {
        name: "Minestrone italiano",
        description: "Sopa de legumes com massa italiana e parmesão",
        price: "R$ 39",
      },
      {
        name: "Canja de galinha",
        price: "R$ 32",
      },
      {
        name: "Caldo de peixe regional",
        price: "R$ 28",
      },
    ],
  },
  {
    id: "pizzas",
    label: "Pizzas",
    intro: "Retangular, farinha italiana e longa fermentação. M 6 fatias · G 12 fatias.",
    items: [
      { name: "Mozzarella", description: "Mussarela e orégano", price: "R$ 39 / R$ 59" },
      { name: "Margherita", description: "Tomate, manjericão e mussarela", price: "R$ 42 / R$ 64" },
      { name: "Calabresa", description: "Mussarela, calabresa, cebola e orégano", price: "R$ 49 / R$ 75" },
      { name: "Portuguesa", description: "Mussarela, ovos, orégano, presunto e cebola", price: "R$ 55 / R$ 83" },
      { name: "Alho e bacon", description: "Mussarela, alho, bacon e manjericão", price: "R$ 52 / R$ 82" },
      { name: "Vegetariana", description: "Mussarela, manjericão, berinjela, abobrinha, cogumelos e palmito", price: "R$ 50 / R$ 80" },
      { name: "Bella Italia", description: "Tomate, manjericão e gorgonzola", price: "R$ 50 / R$ 80" },
      { name: "Salinas", description: "Mussarela, orégano, cebola e carne de sol", price: "R$ 58 / R$ 91" },
      { name: "Diavola", description: "Mussarela, orégano, cebola, pimenta e salame", price: "R$ 56 / R$ 87" },
      { name: "Aos queijos", description: "Mussarela, parmesão, provolone, gorgonzola e orégano", price: "R$ 58 / R$ 94" },
      { name: "Da montanha", description: "Mussarela, manjericão, champignon e funghi porcini", price: "R$ 61 / R$ 94" },
      { name: "Frutos do mar", description: "Mussarela, sururu, polvo, lula, peixe e camarão", price: "R$ 75 / R$ 115" },
      { name: "Salmon", description: "Mussarela, salmão, cebola, Philadelphia e orégano", price: "R$ 69 / R$ 105" },
      { name: "Camarão", description: "Mussarela, orégano e camarão", price: "R$ 65 / R$ 98" },
      { name: "Nutella", description: "Creme de chocolate avelã", price: "R$ 47 / R$ 83" },
      { name: "Chocolate", description: "Chocolate com morangos", price: "R$ 45 / R$ 80" },
      { name: "Fantasia", description: "Banana com canela e leite condensado", price: "R$ 43 / R$ 78" },
    ],
  },
  {
    id: "bebidas",
    label: "Bebidas",
    intro: "Adega com mais de 200 rótulos nacionais e importados.",
    items: [
      { name: "Taça de vinho", description: "Branco, tinto ou rosé", price: "R$ 21" },
      { name: "Taça de espumante brut", price: "R$ 28" },
      { name: "Heineken / Stella / Corona", price: "a partir de R$ 12" },
      { name: "Balde com 6 long necks", price: "a partir de R$ 65" },
      { name: "Negroni", price: "R$ 36" },
      { name: "Aperol Spritz", price: "R$ 39" },
      { name: "Gin tônica importado", price: "R$ 43" },
      { name: "Caipirinha / Caipiroska", price: "a partir de R$ 25" },
      { name: "Suco natural (copo / jarra)", price: "a partir de R$ 12" },
      { name: "Café expresso / coado / cappuccino", price: "a partir de R$ 4" },
      { name: "Água / refrigerante / tônica", price: "a partir de R$ 3" },
    ],
  },
  {
    id: "almoco",
    label: "Almoço",
    intro: "Servidos exclusivamente no almoço até 17h30.",
    items: [
      { name: "Almoço fitness peixe / carne / frango", price: "R$ 36" },
      { name: "Almoço italiano peixe / carne / frango", price: "R$ 39" },
      { name: "Almoço caiçara", price: "R$ 32" },
      { name: "Almoço da roça", price: "R$ 32" },
    ],
  },
];
