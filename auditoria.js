// SISTEMA DE EMBARQUE VIP - ESCRITO PELO DEV JÚNIOR
// Contém 3 erros graves de Orientação a Objetos!



//RELATÓRIO DE AUDITORIA VIP
//Auditores: [Gabriel Bombarda Tostes]

//1. Por que o código quebrou na linha do constructor do PassageiroVIP? O que faltava e para que serve?
//R: [O código quebrou porque faltava usar o super() antes do: "this.categoriaLounge = categoriaLounge;" , pois ele aciona o construtor da classe base ]

//2. Por que o método exibirCredencial() deu erro de privacidade? Como resolvemos isso usando o conceito de Getter?
//R: [O método exibirCredencial() deu erro de privacidade porque tentou acessar diretamente a propriedade privada #cpf da classe Passageiro. Para resolver, criei um getter lerCpf, que permite acessar o valor do CPF]

//3. Por que a linha cliente1.#cpf = "000..." é considerada uma falha de segurança (Encapsulamento)?
//R: [Ela altera um dado privado diretamente a partir do escopo externo.Isso ignora as regras de segurança e validação interna.O JavaScript bloqueia a ação para manter a integridade dos dados.]




class Passageiro {
    #cpf; // Dado sensível, protegido por lei!
    
    constructor(nome, cpfPassado) {
        this.nome = nome;
        this.#cpf = cpfPassado;
    }

    get lerCpf() {
        return this.#cpf;
    }
}

class PassageiroVIP extends Passageiro {
    constructor(nome, cpfPassado, categoriaLounge) {
        // O Junior esqueceu de algo muito importante aqui para a Herança funcionar!
        super(nome, cpfPassado);
        this.categoriaLounge = categoriaLounge; 
    }

    exibirCredencial() {
        // O Junior tentou acessar o CPF direto, mas ele é privado na classe mãe!
        console.log(`Passageiro VIP: ${this.nome} | CPF: ${this.lerCpf} | Lounge: ${this.categoriaLounge}`);
    }
}

try {
    console.log("Iniciando sistema de embarque VIP...");
    
    let cliente1 = new PassageiroVIP("Ana Souza", "111.222.333-44", "Diamante");
    
    
    cliente1.exibirCredencial();

} catch (erro) {
    console.error("ALERTA CRÍTICO NO PORTÃO DE EMBARQUE:", erro.message);
}


