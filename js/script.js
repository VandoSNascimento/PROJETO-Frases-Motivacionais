function gerarFraseMotivacional() {

 const frases = ["Em busca do ótimo não se faz o bom.",
  "A persistência é o caminho do êxito.",
   "A sorte favorece a mente bem preparada.",
    "A vontade de vencer é importante, mas a vontade de se preparar é vital.",
     "Coragem é a resistência ao medo, domínio do medo, e não a ausência do medo.",
      "Acredirte que você pode, assim você já está no meio do caminho.",
        "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
          "A única maneira de fazer um execelente trabalho é amar o que você faz.",
            "Não importa o quão devagar você vá, desde que você não pare.",
              "O futuro pertence áqueles que acreditam na beleza de seus sonhos.",
]

const numeroAleatorio = Math.floor(Math.random() * 10)

const frase = frases[numeroAleatorio]
document.getElementById("frase").innerHTML = frase
  
}