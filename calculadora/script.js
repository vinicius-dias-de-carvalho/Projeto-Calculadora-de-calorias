let alimentos = [
  {
    id: 1,
    nome: "Arroz branco",
    medida: "1 colher de sopa",
    calorias: 35,
    proteina: 0.6
  },
  {
    id: 2,
    nome: "Feijão carioca",
    medida: "1 concha média",
    calorias: 75,
    proteina: 4.8
  },
  {
    id: 3,
    nome: "Ovo cozido",
    medida: "1 unidade",
    calorias: 70,
    proteina: 6.3
  },
  {
    id: 4,
    nome: "Pernil suíno magro",
    medida: "100g",
    calorias: 165,
    proteina: 28
  },
  {
    id: 5,
    nome: "Peito de frango grelhado",
    medida: "100g",
    calorias: 159,
    proteina: 32
  },
  {
    id: 6,
    nome: "Fígado bovino grelhado",
    medida: "100g",
    calorias: 175,
    proteina: 26
  }
]

let consumidos = []


function gerarcard(lista){
    let gerar = lista.map(({id, nome, medida, calorias,proteina})=>`
    <div class="card">
    <h3>Nome: ${nome}</h3>
    <p>medida: ${medida}</p>
    <p>Calorias: ${calorias}</p>
    <p>Proteina: ${proteina}</p>
    <button onclick="adicionar(${id})" >adicionar porção</button>
    <select id="qtd-${id}">
    <option value="1">1 unidade</option>
                <option value="2">2 unidades</option>
                <option value="3">3 unidades</option>
                <option value="4">4 unidades</option></select>
    </div>`).join('')

    return gerar
}

document.getElementById('grid-alimentos').innerHTML = gerarcard(alimentos)


function adicionar(id){
  let qtd = Number(document.getElementById(`qtd-${id}`).value)
   if(!qtd || qtd < 2)qtd = 1;

  let resultado = alimentos.find((p)=> p.id == id)
  let ver = consumidos.find((p)=> p.id === id)
  if(ver){
    ver.quantidade += 1
  }else{
    consumidos.push({
      ...resultado,
      quantidade: 1
    })
  }
  


 atualizartotais()
 consumidoshoje();
}
 function atualizartotais(){
   document.getElementById('total-calorias').textContent = consumidos.reduce((total, item)=> total + item.calorias * item.quantidade, 0)

 document.getElementById('total-proteina').textContent = consumidos.reduce((total, item)=> total + item.proteina * item.quantidade, 0 ).toFixed(1)
 }

function consumidoshoje(){
 let lista = document.getElementById("lista-consumidos")
 lista.innerHTML = ""
   
    consumidos.forEach((item)=> {lista.innerHTML += `<div class="card">
    <h3>${item.nome}</h3>
    <p>media: ${item.medida}</p>
    <p>Calorias: ${item.calorias}</p>
    <p>Proteina: ${item.proteina}</p>
    <p>quantidade:  ${item.calorias * item.quantidade } | ${(item.proteina * item.quantidade ).toFixed(1)} | ${item.quantidade} </p>
   <button onclick="remover(${item.id})">Remover item</button>
    </div>`})
    
     
   }

   function remover(id){
   let item = consumidos.find((p)=> p.id === id)
   
   
  if(item){
  item.quantidade -= 1

  }
  if(item.quantidade <= 0){
    consumidos = consumidos.filter((p)=> p.id !== id)
   }
   
   
   atualizartotais();
   consumidoshoje()
   
    

   }