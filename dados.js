/* ============ DADOS EDITÁVEIS (usados pelo site E pelo 3D) ============
   WhatsApp: só dígitos, com 55 + DDD.
   Status de cada lote: "disponivel" | "reservado" | "vendido"
   Preço: texto livre, ex. "R$ 120.000". Sem preço = "Sob consulta".
   Exemplo:  "C-12": { status: "reservado", preco: "R$ 120.000" },          */
const CONFIG = {
  nome: "Reserva do Lago",
  cidade: "Ituverava - SP",
  whatsapp: "5516981230009",
  precoPadrao: "Sob consulta",
  casasExemplo: ["A-01", "B-05", "C-12", "D-01", "A-03", "B-01", "C-14", "B-04", "B-06", "C-13"]   // lotes que mostram uma casa ilustrativa no 3D
};
const LOTES = {
};
/* ====================================================================== */
