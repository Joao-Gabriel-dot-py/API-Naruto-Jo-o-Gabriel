document.addEventListener("DOMContentLoaded", function(){
    // Capturando os elementos do DOM   
    const btnKonoha = document.getElementById("button-konoha")
    const btnSuna = document.getElementById("button-suna")
    const btnKiri = document.getElementById("button-kiri")
    const btnIwa = document.getElementById("button-iwa")
    const btnKumo = document.getElementById("button-kumo")
    const btnAme = document.getElementById("button-ame")
    const telaVilasGrupoNinjas = document.querySelector(".grupo-ninjas")
    const vilasBody = document.getElementById("vilas-body")
    const botoesVilas = document.querySelectorAll(".botoes-vilas")
    const vilasDarkHeader = document.querySelector(".vilas-purple-header")
    const tituloVila = document.getElementById("titulo-vila")
    const vilasFooter = document.querySelector(".vilas-footer")

    //Se conectando com a API do naruto

    let DadosNinjas = null

    fetch("https://naruto-br-api.site/characters/")
        .then(response => response.json())
        .then(data => {
            DadosNinjas = data
        })

    
    // Criando uma função que itera e cria os cards

    function construirCards(dados, id, classe){
        // Iterando em um conjunto de dados
        for (const ninja of dados){
            // Verificando o id da villa do ninja
            if (ninja.village.id == id){
                // Criando os cards
                const card = document.createElement("div")
                card.classList.add("card")
                card.classList.add(classe)
                const card_front = document.createElement("div")
                card_front.classList.add("card-front")
                const card_back = document.createElement("div")
                card_back.classList.add("card-back")

                // Criando as informações da frente do card
                const nomeNinja = document.createElement("h2")
                const imagemNinja = document.createElement("img")

                // Criando as informações do verso da card
                const rankNinja = document.createElement("p")
                const sobreNinja = document.createElement("p")
                const jutsusNinja = document.createElement("p")

                // Configurando a imagem e os jutsus
                const img_ninja = ninja.images[0].image_url
                let nomesJutsus = []
                
                for (const jutsu of ninja.jutsus){
                    nomesJutsus += jutsu.name
                }

                 // Criando as informações que vão para os parágrafos
                
                // Rótulos de Span
                const rankRotulo = document.createElement("span")
                rankRotulo.textContent = "Rank: "
                const sobreRotulo = document.createElement("span")
                sobreRotulo.textContent = "Sobre: "
                const justusRotulo = document.createElement("span")
                justusRotulo.textContent = "Jutsus: "

                // Textos
                const rankNinjaTexto = document.createTextNode(ninja.rank)
                const sobreNinjaTexto = document.createTextNode(ninja.summary.slice(0, ninja.summary.indexOf(".")))
                let jutsuNinjaText = null

                if (nomesJutsus.length === 0){
                    jutsuNinjaText = document.createTextNode("Quem fez a API não colocou os jutsus deste personagem.")
                } else {
                    jutsuNinjaText = document.createTextNode(nomesJutsus)
                }
                
                // Adicionando as informações

                rankNinja.appendChild(rankRotulo)
                rankNinja.appendChild(rankNinjaTexto)
                sobreNinja.appendChild(sobreRotulo)
                sobreNinja.appendChild(sobreNinjaTexto)
                jutsusNinja.appendChild(justusRotulo)
                jutsusNinja.appendChild(jutsuNinjaText)
                nomeNinja.textContent = ninja.name
                imagemNinja.src = img_ninja
 


                // Renderizando na tela - card front
                card_front.appendChild(nomeNinja)
                card_front.appendChild(imagemNinja)

                // Renderizando na tela - card back
                card_back.appendChild(rankNinja)
                card_back.appendChild(sobreNinja)
                card_back.appendChild(jutsusNinja)

                card.appendChild(card_front)
                card.appendChild(card_back)
                telaVilasGrupoNinjas.appendChild(card)

            }
        }
    }

    // Criando a função que renderiza os cards por cada vila.
    function acessarNinjas(){
        const idBotao = this.getAttribute("id")

        switch (idBotao) {
            case "button-konoha":
                telaVilasGrupoNinjas.innerHTML = ""
                vilasBody.style.backgroundImage = "url(Assets/Images/Konohagakure_no_Sato.webp)"
                tituloVila.textContent = "Ninjas de Konohagakure"
                vilasDarkHeader.style.backgroundColor = "var(--konoha-dark-color)"
                botoesVilas.forEach(function(botao) {
                    botao.style.color = "var(--konoha-botoes)"
                })
                vilasFooter.style.backgroundColor = "var(--konoha-dark-color)"
                construirCards(DadosNinjas, 1, "card-konoha")
                
            break
            case "button-suna":
                telaVilasGrupoNinjas.innerHTML = ""
                vilasBody.style.backgroundImage = "url(Assets/Images/Sunagakure_no_sato.png)"
                tituloVila.textContent = "Ninjas de Sunagakure"
                vilasDarkHeader.style.backgroundColor = "var(--suna-dark-color)"
                botoesVilas.forEach(function(botao) {
                    botao.style.color = "var(--suna-botoes)"
                })
                vilasFooter.style.backgroundColor = "var(--suna-dark-color)"
                construirCards(DadosNinjas, 2, "card-suna")

            break
            case "button-kiri":
                telaVilasGrupoNinjas.innerHTML = ""
                vilasBody.style.backgroundImage = "url(Assets/Images/kirigakure_no_sato.png)"
                tituloVila.textContent = "Ninjas de Kirigakure"
                vilasDarkHeader.style.backgroundColor = "var(--kiri-dark-color)"
                botoesVilas.forEach(function(botao) {
                    botao.style.color = "var(--kiri-botoes)"
                })
                vilasFooter.style.backgroundColor = "var(--kiri-dark-color)"
                construirCards(DadosNinjas, 3, "card-kiri")

            break
            case "button-iwa":
                telaVilasGrupoNinjas.innerHTML = ""
                vilasBody.style.backgroundImage = "url(Assets/Images/Iwagakure_no_sato.png)"
                tituloVila.textContent = "Ninjas de Iwagakure"
                vilasDarkHeader.style.backgroundColor = "var(--iwa-dark-color)"
                botoesVilas.forEach(function(botao) {
                    botao.style.color = "var(--iwa-botoes)"
                })
                vilasFooter.style.backgroundColor = "var(--iwa-dark-color)"
                construirCards(DadosNinjas, 5, "card-iwa")

            break
            case "button-kumo":
                telaVilasGrupoNinjas.innerHTML = ""
                vilasBody.style.backgroundImage = "url(Assets/Images/kumogakure_no_sato.png)"
                tituloVila.textContent = "Ninjas de Kumogakure"
                vilasDarkHeader.style.backgroundColor = "var(--kumo-dark-color)"
                botoesVilas.forEach(function(botao) {
                    botao.style.color = "var(--kumo-botoes)"
                })
                vilasFooter.style.backgroundColor = "var(--kumo-dark-color)"
                construirCards(DadosNinjas, 4, "card-kumo")

            break
            case "button-ame":
                telaVilasGrupoNinjas.innerHTML = ""
                vilasBody.style.backgroundImage = "url(Assets/Images/Amegakure_no_sato.png)"
                tituloVila.textContent = "Ninjas de Amegakure"
                vilasDarkHeader.style.backgroundColor = "var(--ame-dark-color)"
                botoesVilas.forEach(function(botao) {
                    botao.style.color = "var(--ame-botoes)"
                })
                vilasFooter.style.backgroundColor = "var(--ame-dark-color)"
                construirCards(DadosNinjas, 6, "card-ame")

            break
        }
    }

    // Colocando os eventos dentro dos botões
    btnKonoha.addEventListener("click", acessarNinjas)
    btnSuna.addEventListener("click", acessarNinjas)
    btnKiri.addEventListener("click", acessarNinjas)
    btnIwa.addEventListener("click", acessarNinjas)
    btnKumo.addEventListener("click", acessarNinjas)
    btnAme.addEventListener("click", acessarNinjas)
})