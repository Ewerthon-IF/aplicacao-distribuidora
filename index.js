document.addEventListener('DOMContentLoaded', () => {
    const telhas = {
        "Catálogo A": {
            "Recife e região": [
                { modelo: "TELHA PVC MODELO: MINIONDA 1.2MM", tamanho: [2.44, 0.50], cinza: 45.90, marrom: 59.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [2.40, 0.88], cinza: 69.90, marrom: 89.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [1.97, 0.88], cinza: 59.90, marrom: 69.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [2.30, 0.86], cinza: 84.90, marrom: 91.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [3.28, 0.86], marrom: 159.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [1.97, 0.86], marrom: 79.90 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.88, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.86, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "PLACA PVC 3D", tamanho: [0.25, 0.25], valor: 9.90 },
                { modelo: "PLACA PVC 3D", tamanho: [0.50, 0.50], valor: 19.90 }
            ]
        },
        "Catálogo B": {
            "Paraiba": [
                { modelo: "TELHA PVC MODELO: MINIONDA 1.2MM", tamanho: [2.44, 0.50], cinza: 45.90, marrom: 55.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [2.40, 0.88], cinza: 69.90, marrom: 84.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [1.97, 0.88], cinza: 58.90, marrom: 74.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [2.30, 0.86], cinza: 83.90, marrom: 90.00 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [3.28, 0.86], marrom: 169.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [1.97, 0.86], marrom: 81.90 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.88, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.86, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "PLACA PVC 3D", tamanho: [0.25, 0.25], valor: 9.90 },
                { modelo: "PLACA PVC 3D", tamanho: [0.50, 0.50], valor: 19.90 }
            ]
        },
        "Catálogo C": {
            "Rota Interior": [
                { modelo: "TELHA PVC MODELO: MINIONDA 1.2MM", tamanho: [2.44, 0.50], cinza: 45.90, marrom: 59.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [2.40, 0.88], cinza: 74.90, marrom: 89.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [1.97, 0.88], cinza: 64.90, marrom: 78.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [2.30, 0.86], cinza: 86.90, marrom: 94.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [3.28, 0.86], marrom: 169.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [1.97, 0.86], marrom: 84.90 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.88, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.86, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "PLACA PVC 3D", tamanho: [0.25, 0.25], valor: 9.90 },
                { modelo: "PLACA PVC 3D", tamanho: [0.50, 0.50], valor: 19.90 }
            ],
            "Rota RN": [
                { modelo: "TELHA PVC MODELO: MINIONDA 1.2MM", tamanho: [2.44, 0.50], cinza: 45.90, marrom: 59.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [2.40, 0.88], cinza: 74.90, marrom: 89.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [1.97, 0.88], cinza: 64.90, marrom: 78.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [2.30, 0.86], cinza: 86.90, marrom: 94.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [3.28, 0.86], marrom: 169.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [1.97, 0.86], marrom: 84.90 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.88, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.86, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "PLACA PVC 3D", tamanho: [0.25, 0.25], valor: 9.90 },
                { modelo: "PLACA PVC 3D", tamanho: [0.50, 0.50], valor: 19.90 }
            ]
        },
        "Catálogo D": {
            "Arcoverde": [
                { modelo: "TELHA PVC MODELO: MINIONDA 1.2MM", tamanho: [2.44, 0.50], cinza: 49.90, marrom: 59.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [2.40, 0.88], cinza: 79.90, marrom: 93.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [1.97, 0.88], cinza: 69.90, marrom: 83.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [2.30, 0.86], cinza: 89.90, marrom: 104.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [3.28, 0.86], marrom: 169.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [1.97, 0.86], marrom: 94.90 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.88, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.86, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "PLACA PVC 3D", tamanho: [0.25, 0.25], valor: 9.90 },
                { modelo: "PLACA PVC 3D", tamanho: [0.50, 0.50], valor: 19.90 }
            ]
        },
        "Retirar na loja": {
            "Recife e região": [
                { modelo: "TELHA PVC MODELO: MINIONDA 1.2MM", tamanho: [2.44, 0.50], cinza: 45.90, marrom: 59.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [2.40, 0.88], cinza: 69.90, marrom: 89.90 },
                { modelo: "TELHA PVC MODELO: PLAN 1.5MM", tamanho: [1.97, 0.88], cinza: 59.90, marrom: 69.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [2.30, 0.86], cinza: 84.90, marrom: 91.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [3.28, 0.86], marrom: 159.90 },
                { modelo: "TELHA PVC MODELO: COLONIAL 2MM", tamanho: [1.97, 0.86], marrom: 79.90 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.88, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "CUMEEIRAS / CAPOTES", tamanho: [0.86, 0.35], cumeeira_central: 75.00, cumeeira_espigao: 80.00 },
                { modelo: "PLACA PVC 3D", tamanho: [0.25, 0.25], valor: 9.90 },
                { modelo: "PLACA PVC 3D", tamanho: [0.50, 0.50], valor: 19.90 }
            ]
        }
    };

    const regionSelect = document.getElementById('regionSelect');
    const citySelect = document.getElementById('citySelect');
    const routeSelect = document.getElementById('routeSelect');
    const tipoTelhaSelect = document.getElementById('tipoTelhaSelect');
    const corTelhaSelect = document.getElementById('corTelhaSelect');
    const tipoCumeeiraSelect = document.getElementById('tipoCumeeiraSelect');
    const larguraInput = document.getElementById('largura');
    const comprimentoInput = document.getElementById('comprimento');
    const quantidadeTelhasInput = document.getElementById('quantidadeTelhas');
    const incluirParafusoCheckbox = document.getElementById('incluirParafuso');
    const incluirFreteCheckbox = document.getElementById('incluirFrete');
    const descontoTelhaCheckbox = document.getElementById('descontoTelha');
    const descontoFreteCheckbox = document.getElementById('descontoFrete');
    const descontoParafusoCheckbox = document.getElementById('descontoParafuso');
    const descontoTelhaValorInput = document.getElementById('descontoTelhaValor');
    const descontoFreteValorInput = document.getElementById('descontoFreteValor');
    const descontoParafusoValorInput = document.getElementById('descontoParafusoValor');
    const resultadoDiv = document.getElementById('resultado');
    const taxaPerdaInput = document.getElementById('taxaPerda');
    const inclinacaoInput = document.getElementById('inclinacao');
    const orcamentoDiv = document.getElementById('orcamento');
    const pedidoDiv = document.getElementById('pedido');
    const quantidadeKitsParafusosInput = document.getElementById('quantidadeKitsParafusos');
    const copiarTextoButton = document.getElementById('copiarTexto');
    const freteInput = document.createElement('input');
    freteInput.type = 'number';
    freteInput.id = 'freteInput';
    freteInput.placeholder = 'Insira o valor do frete';
    freteInput.style.display = 'none';
    const incluirFreteContainer = document.querySelector('label[for="incluirFrete"]');
    incluirFreteContainer.insertAdjacentElement('afterend', freteInput);
    const tipoTelhadoSelect = document.getElementById('tipoTelhado');
    const corCumeeiraSelect = document.getElementById('corCumeeiraSelect');

    const cidadesPorRegiao = {
        "Catálogo A": {
            "Região Metropolitana": ["Igarassu", "Jaboatão dos Guararapes", "Recife", "Paulista", "Camaragibe", "Cabo de Santo Agostinho", "Escada", "Ipojuca"],
        },
        "Catálogo B": {
            "Rota PB": ["Itapissuma", "Goiana", "Alhandra", "Conde", "Jacumã", "Santa Rita", "João Pessoa", "Bayeux"],
        },
        "Catálogo C": {
            "Rota Interior": ["Moreno", "Vitória de Santo Antão", "Pombos", "Gravata", "Sairé", "Bezerros", "Caruaru", "Chã grande"],
            "Rota RN": ["Natal", "Mossoró", "Parnamirim", "São Gonçalo do Amarante", "Macaíba", "Ceará-Mirim", "Caicó", "Açu"]
        },
        "Catálogo D": {
            "Arcoverde": []
        },
        "Retirar na loja": {
            "Recife e região": []
        }
    };

    regionSelect.addEventListener('change', (evento) => {
        const regiaoSelecionada = evento.target.value;
        routeSelect.innerHTML = '<option value="" disabled selected>-- Selecione uma rota --</option>';

        if (regiaoSelecionada === "Catálogo A") {
            routeSelect.innerHTML += '<option value="Região Metropolitana">Rota Recife</option>';
        } else if (regiaoSelecionada === "Catálogo B") {
            routeSelect.innerHTML += '<option value="Rota PB">Rota PB</option>';
        } else if (regiaoSelecionada === "Retirar na loja") {
            routeSelect.innerHTML += '<option value="Recife e região">Recife e região</option>';
            citySelect.innerHTML = '<option value="Recife e região">Recife e região</option>';
            citySelect.disabled = true;
            atualizarTelhas("Retirar na loja", "Recife e região");
        } else if (regiaoSelecionada === "Catálogo C") {
            routeSelect.innerHTML += '<option value="Rota Interior">Rota Interior</option>';
            routeSelect.innerHTML += '<option value="Rota RN">Rota RN</option>';
        } else if (regiaoSelecionada === "Catálogo D") {
            routeSelect.innerHTML += '<option value="Arcoverde">Arcoverde</option>';
            citySelect.innerHTML = '<option value="Arcoverde">Arcoverde</option>';
            citySelect.disabled = true;
            atualizarTelhas("Catálogo D", "Arcoverde");
        } else {
            incluirFreteCheckbox.disabled = false;
        }
    });

    routeSelect.addEventListener('change', (evento) => {
        const regiaoSelecionada = regionSelect.value;
        const rotaSelecionada = evento.target.value;

        if (rotaSelecionada === "Outros") {
            freteInput.style.display = 'block';
            citySelect.innerHTML = '<option value="Outros">Outros</option>';
            citySelect.disabled = true;
        } else {
            freteInput.style.display = 'none';
            citySelect.disabled = false;
            citySelect.innerHTML = '<option value="" disabled selected>-- Escolha uma cidade --</option>';
            const cidades = cidadesPorRegiao[regiaoSelecionada][rotaSelecionada];
            cidades.forEach(cidade => {
                const option = document.createElement('option');
                option.value = cidade;
                option.textContent = cidade;
                citySelect.appendChild(option);
            });
            citySelect.innerHTML += '<option value="Outros">Outros</option>';
        }
        atualizarTelhas(regiaoSelecionada, rotaSelecionada);
    });

    citySelect.addEventListener('change', () => {
        const cidadeSelecionada = citySelect.value;

        if (cidadeSelecionada === "Outros") {
            incluirFreteCheckbox.checked = false;
            incluirFreteCheckbox.disabled = true;
            freteInput.style.display = 'block';
        } else {
            incluirFreteCheckbox.disabled = false;
            freteInput.style.display = 'none';
        }
    });

    function atualizarTelhas(regiaoSelecionada, rotaSelecionada) {
        let telhasDaRegiao;

        if (regiaoSelecionada === "Catálogo A") {
            if (rotaSelecionada === "Região Metropolitana") {
                telhasDaRegiao = telhas["Catálogo A"]["Recife e região"];
            }
        } else if (regiaoSelecionada === "Catálogo B") {
            if (rotaSelecionada === "Rota PB") {
                telhasDaRegiao = telhas["Catálogo B"]["Paraiba"];
            }
        } else if (regiaoSelecionada === "Catálogo C") {
            if (rotaSelecionada === "Rota Interior" || rotaSelecionada === "Rota RN") {
                telhasDaRegiao = telhas["Catálogo C"][rotaSelecionada];
            }
        } else if (regiaoSelecionada === "Catálogo D") {
            if (rotaSelecionada === "Arcoverde") {
                telhasDaRegiao = telhas["Catálogo D"]["Arcoverde"];
            }
        } else if (regiaoSelecionada === "Retirar na loja") {
            telhasDaRegiao = telhas["Retirar na loja"]["Recife e região"];
        }

        tipoTelhaSelect.innerHTML = '<option value="" disabled selected>-- Selecione o modelo de telha --</option>';
        if (telhasDaRegiao) {
            telhasDaRegiao.forEach(telha => {
                const option = document.createElement('option');
                option.value = JSON.stringify(telha);
                option.textContent = `${telha.modelo} - ${telha.tamanho.join(' x ')} m`;
                tipoTelhaSelect.appendChild(option);
            });
        }
    }

    tipoTelhaSelect.addEventListener('change', () => {
        const telhaSelecionada = JSON.parse(tipoTelhaSelect.value);
        corTelhaSelect.innerHTML = '';
        tipoCumeeiraSelect.innerHTML = '';
        corCumeeiraSelect.innerHTML = '';

        if (telhaSelecionada.modelo === "CUMEEIRAS / CAPOTES") {
            const optionCentral = document.createElement('option');
            optionCentral.value = 'cumeeira_central';
            optionCentral.textContent = 'Cumeeira Central';
            tipoCumeeiraSelect.appendChild(optionCentral);

            const optionEspigao = document.createElement('option');
            optionEspigao.value = 'cumeeira_espigao';
            optionEspigao.textContent = 'Cumeeira Espigão';
            tipoCumeeiraSelect.appendChild(optionEspigao);

            document.querySelector('label[for="tipoCumeeiraSelect"]').classList.add('ativo');
            tipoCumeeiraSelect.classList.add('ativo');
            document.querySelector('label[for="corCumeeiraSelect"]').classList.add('ativo');
            corCumeeiraSelect.classList.add('ativo');

            const coresCumeeira = ['cinza', 'marrom', 'marfim'];
            coresCumeeira.forEach(cor => {
                const option = document.createElement('option');
                option.value = cor;
                option.textContent = cor.charAt(0).toUpperCase() + cor.slice(1);
                corCumeeiraSelect.appendChild(option);
            });

            document.querySelector('label[for="corTelhaSelect"]').classList.remove('ativo');
            corTelhaSelect.classList.remove('ativo');
            corTelhaSelect.parentElement.querySelector('label[for="corTelhaSelect"]').classList.add('elemento-oculto');
            corTelhaSelect.classList.add('elemento-oculto');

            if (telhaSelecionada.tamanho[0] === 0.86) {
                taxaPerdaInput.value = 10; 
                inclinacaoInput.value = 0;
            } else {
                taxaPerdaInput.value = 8;
                inclinacaoInput.value = 0;
            }
        
        } else if (telhaSelecionada.modelo === "PLACA PVC 3D") {
            const option = document.createElement('option');
            option.value = telhaSelecionada.valor;
            option.textContent = `R$ ${telhaSelecionada.valor}`;
            corTelhaSelect.appendChild(option);

            document.querySelector('label[for="corTelhaSelect"]').innerHTML = '<strong>Preço da telha:</strong>';
            document.querySelector('label[for="corTelhaSelect"]').classList.add('ativo');
            corTelhaSelect.classList.add('ativo');
            document.querySelector('label[for="tipoCumeeiraSelect"]').classList.remove('ativo');
            tipoCumeeiraSelect.classList.remove('ativo');
            document.querySelector('label[for="corCumeeiraSelect"]').classList.remove('ativo');
            corCumeeiraSelect.classList.remove('ativo');
            corTelhaSelect.parentElement.querySelector('label[for="corTelhaSelect"]').classList.remove('elemento-oculto');
            corTelhaSelect.classList.remove('elemento-oculto');
        } else {
            if (telhaSelecionada.cinza) {
                const option = document.createElement('option');
                option.value = 'cinza';
                option.textContent = 'Cinza';
                corTelhaSelect.appendChild(option);
            }
            if (telhaSelecionada.marrom) {
                const option = document.createElement('option');
                option.value = 'marrom';
                option.textContent = 'Marrom';
                corTelhaSelect.appendChild(option);
            }

            document.querySelector('label[for="corTelhaSelect"]').innerHTML = '<strong>Selecione a cor da telha:</strong>';
            document.querySelector('label[for="corTelhaSelect"]').classList.add('ativo');
            corTelhaSelect.classList.add('ativo');
            document.querySelector('label[for="tipoCumeeiraSelect"]').classList.remove('ativo');
            tipoCumeeiraSelect.classList.remove('ativo');
            document.querySelector('label[for="corCumeeiraSelect"]').classList.remove('ativo');
            corCumeeiraSelect.classList.remove('ativo');
            corTelhaSelect.parentElement.querySelector('label[for="corTelhaSelect"]').classList.remove('elemento-oculto');
            corTelhaSelect.classList.remove('elemento-oculto');

            taxaPerdaInput.value = 10; 
            inclinacaoInput.value = 15;
        }
    });

    tipoTelhaSelect.addEventListener('change', () => {
        if (!JSON.parse(tipoTelhaSelect.value).modelo.includes("CUMEEIRAS / CAPOTES")) {
            taxaPerdaInput.value = 10;
            inclinacaoInput.value = 15;
        }
    });

    larguraInput.addEventListener('input', () => {
        if (larguraInput.value) {
            quantidadeTelhasInput.disabled = true;
            limparErros();
        } else {
            quantidadeTelhasInput.disabled = false;
        }
        if (larguraInput.value && comprimentoInput.value) {
            quantidadeTelhasInput.disabled = true;
            limparErros();
        } else {
            quantidadeTelhasInput.disabled = false;
        }
    });

    comprimentoInput.addEventListener('input', () => {
        if (larguraInput.value && comprimentoInput.value) {
            quantidadeTelhasInput.disabled = true;
            limparErros();
        } else {
            quantidadeTelhasInput.disabled = false;
        }
    });

    quantidadeTelhasInput.addEventListener('input', () => {
        if (quantidadeTelhasInput.value) {
            larguraInput.disabled = true;
            comprimentoInput.disabled = true;
            limparErros();
        } else {
            larguraInput.disabled = false;
            comprimentoInput.disabled = false;
        }
    });

    function formatarPreco(preco) {
        return preco.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function calcular() {
        const telhaSelecionada = JSON.parse(tipoTelhaSelect.value);
        const corSelecionada = corTelhaSelect.value;
        const tipoCumeeiraSelecionada = tipoCumeeiraSelect.value;
        const corCumeeiraSelecionada = corCumeeiraSelect.value;
        const largura = parseFloat(larguraInput.value);
        const comprimento = parseFloat(comprimentoInput.value);
        const taxaPerda = parseFloat(taxaPerdaInput.value) / 100;
        const inclinacao = parseFloat(inclinacaoInput.value) / 100;
        const tipoTelhado = tipoTelhadoSelect.value;
        const rotaSelecionada = routeSelect.value;

        let quantidadeTelhas;
        let quantidadeParafusos;

        if (telhaSelecionada.modelo === "CUMEEIRAS / CAPOTES") {
            if (quantidadeTelhasInput.value) {
                quantidadeTelhas = parseInt(quantidadeTelhasInput.value);
            } else {
                const areaTotal = largura * comprimento;
                if (telhaSelecionada.tamanho[0] === 0.86) {
                    quantidadeTelhas = Math.ceil(areaTotal / (0.86 - 0.10));
                } else {
                    quantidadeTelhas = Math.ceil(areaTotal / 0.80); 
                }
            }
            quantidadeParafusos = quantidadeTelhas * 6;
        } else {
            if (tipoTelhado === "umaAgua") {
                quantidadeTelhas = parseInt(quantidadeTelhasInput.value) || Math.ceil((largura * comprimento * (1 + taxaPerda) * (1 + inclinacao)) / (telhaSelecionada.tamanho[0] * telhaSelecionada.tamanho[1]));
            } else if (tipoTelhado === "duasAguas") {
                quantidadeTelhas = parseInt(quantidadeTelhasInput.value) || Math.ceil((largura * (comprimento / 2) * (1 + taxaPerda) * (1 + inclinacao)) / (telhaSelecionada.tamanho[0] * telhaSelecionada.tamanho[1])) * 2;
            }

            if (telhaSelecionada.modelo.includes("MINIONDA")) {
                quantidadeParafusos = quantidadeTelhas * 4;
            } else {
                quantidadeParafusos = quantidadeTelhas * 6;
            }
        }

        const quantidadeKitsParafusos = parseInt(quantidadeKitsParafusosInput.value) || Math.ceil(quantidadeParafusos / 20);

        let preco = 0;
        if (telhaSelecionada.modelo === "CUMEEIRAS / CAPOTES") {
            if (tipoCumeeiraSelecionada === 'cumeeira_central') {
                if (corCumeeiraSelecionada === 'cinza' || corCumeeiraSelecionada === 'marrom' || corCumeeiraSelecionada === 'marfim') {
                    preco = 75.00;
                }
            } else if (tipoCumeeiraSelecionada === 'cumeeira_espigao') {
                if (corCumeeiraSelecionada === 'cinza' || corCumeeiraSelecionada === 'marrom' || corCumeeiraSelecionada === 'marfim') {
                    preco = 80.00;
                }
            }
        } else if (telhaSelecionada.modelo === "PLACA PVC 3D") {
            preco = parseFloat(corSelecionada);
        } else {
            if (corSelecionada === 'cinza') {
                preco = telhaSelecionada.cinza;
            } else if (corSelecionada === 'marrom') {
                preco = telhaSelecionada.marrom;
            }
        }

        const descontoTelhaValor = parseFloat(descontoTelhaValorInput.value) || 0;
        const descontoFreteValor = parseFloat(descontoFreteValorInput.value) || 0;
        const descontoParafusoValor = parseFloat(descontoParafusoValorInput.value) || 0;

        const custoTelhasOriginal = quantidadeTelhas * preco;
        let custoTelhasComDesconto = custoTelhasOriginal;

        if (descontoTelhaCheckbox.checked) {
            custoTelhasComDesconto -= descontoTelhaValor * quantidadeTelhas;
        }

        const custoParafusosOriginal = quantidadeKitsParafusos * 44.90;
        let custoParafusosComDesconto = custoParafusosOriginal;

        if (descontoParafusoCheckbox.checked) {
            custoParafusosComDesconto -= descontoParafusoValor * quantidadeKitsParafusos;
        }

        let custoTotalOriginal = custoTelhasOriginal;

        if (incluirParafusoCheckbox.checked) {
            custoTotalOriginal += custoParafusosOriginal;
        }

        let frete = 0;
        if (regionSelect.value === "Retirar na loja") {
            frete = 0;
        } else if (incluirFreteCheckbox.checked || citySelect.value === "Outros") {
            const regiaoSelecionada = regionSelect.value;
            const cidadeSelecionada = citySelect.value;

            if (cidadeSelecionada === "Outros") {
                frete = parseFloat(freteInput.value) || 0;
            } else if (regiaoSelecionada === "Catálogo B") {
                if (rotaSelecionada === "Rota PB") {
                    const cidadesFreteGratis = ["Conde", "Jacumã", "João Pessoa", "Santa Rita", "Bayeux"];
                    if (cidadesFreteGratis.includes(cidadeSelecionada)) {
                        frete = 0;
                    } else {
                        frete = quantidadeTelhas >= 20 ? 0 : 50.00;
                    }
                } else if (rotaSelecionada === "Rota Interior") {
                    const cidadesFreteGratis = ["Caruaru", "Gravata", "Bezerros", "Chã Grande", "Vitória de Santo Antão"];
                    if (cidadesFreteGratis.includes(cidadeSelecionada)) {
                        frete = 0;
                    } else {
                        frete = quantidadeTelhas >= 20 ? 0 : 50.00;
                    }
                } else if (rotaSelecionada === "Rota RN") {
                    frete = quantidadeTelhas >= 20 ? 0 : 100.00;
                }
            } else if (regiaoSelecionada === "Catálogo A") {
                if (rotaSelecionada === "Região Metropolitana") {
                    const cidadesFreteGratis10 = ["Ipojuca", "Cabo de Santo Agostinho", "Jaboatão dos Guararapes", "Recife", "Camaragibe"];
                    if (cidadesFreteGratis10.includes(cidadeSelecionada)) {
                        frete = quantidadeTelhas >= 10 ? 0 : 50.00;
                    } else {
                        frete = quantidadeTelhas >= 20 ? 0 : 50.00;
                    }
                }
            } else if (regiaoSelecionada === "Catálogo C") {
                if (rotaSelecionada === "Rota Interior" || rotaSelecionada === "Rota RN") {
                    frete = quantidadeTelhas >= 20 ? 0 : 100.00;
                }
            } else if (regiaoSelecionada === "Catálogo D") {
                if (rotaSelecionada === "Arcoverde") {
                    frete = quantidadeTelhas >= 20 ? 0 : 100.00;
                }
            }

            if (descontoFreteCheckbox.checked) {
                frete -= descontoFreteValor;
            }

            custoTotalOriginal += frete;
        }

        let custoTotalComDesconto = custoTelhasComDesconto;

        if (incluirParafusoCheckbox.checked) {
            custoTotalComDesconto += custoParafusosComDesconto;
        }

        custoTotalComDesconto += frete;

        resultadoDiv.innerHTML = `Quantidade de telhas necessárias: ${quantidadeTelhas}<br>
                                  Quantidade de kits de parafusos: ${quantidadeKitsParafusos}<br>
                                  Valor unitário do parafuso: R$ 44.90<br>
                                  Valor unitário da telha: R$ ${formatarPreco(preco)}<br>
                                  Custo das telhas: R$ ${formatarPreco(custoTelhasOriginal)}<br>
                                  ${descontoTelhaCheckbox.checked ? `Valor das telhas com desconto de: R$ ${descontoTelhaValor} por telha: R$ ${formatarPreco(custoTelhasComDesconto)}<br>` : ''}
                                  Custo dos parafusos: R$ ${formatarPreco(custoParafusosOriginal)}<br>
                                  ${descontoParafusoCheckbox.checked ? `Valor dos parafusos com desconto de: R$ ${descontoParafusoValor} por kit: R$ ${formatarPreco(custoParafusosComDesconto)}<br>` : ''}
                                  Custo do frete: ${frete === "Retirar na loja" ? frete : (frete === 0 ? 'Frete Grátis' : `R$ ${formatarPreco(frete)}`)}<br>
                                  Custo total: R$ ${formatarPreco(custoTotalOriginal)}<br>
                                  ${descontoTelhaCheckbox.checked || descontoParafusoCheckbox.checked ? `Custo total com desconto: R$ ${formatarPreco(custoTotalComDesconto)}<br>` : ''}`;
        resultadoDiv.style.display = 'block';
        orcamentoDiv.style.display = 'none';
        pedidoDiv.style.display = 'none';

        return { quantidadeTelhas, custoTelhasComDesconto, frete, custoTotalOriginal, custoTotalComDesconto, telhaSelecionada, quantidadeKitsParafusos, custoParafusosComDesconto, custoParafusosOriginal, custoTelhasOriginal, preco };
    }

    function fazerOrcamento() {
        const { quantidadeTelhas, custoTelhasComDesconto, frete, custoTotalOriginal, custoTotalComDesconto, telhaSelecionada, quantidadeKitsParafusos, custoParafusosComDesconto } = calcular();

        const modeloTelha = telhaSelecionada.modelo.replace("TELHA PVC MODELO: ", "").replace("PLACA PVC 3D", "Placa PVC 3D").replace("CUMEEIRAS / CAPOTES", "Cumeeiras / Capotes");

        const orcamentoTexto = `
<h4>*🧡SÓ AQUI💚*<br>
*NA DISTRIBUIDORA EL SHADAY* <br>
VOCÊ TEM A OFERTA QUE PROCURA!🤭</h4> <br>

<strong> *NOME DO CLIENTE:* </strong> <br>
<strong> *CPF:* </strong>

<br><br>

ORÇAMENTO: <br>
*Quantidade de telhas:*  ${quantidadeTelhas} <br>
*Modelo das telhas:* ${modeloTelha} - ${telhaSelecionada.tamanho.join(' x ')}m<br>
${telhaSelecionada.modelo !== "PLACA PVC 3D" && corTelhaSelect.value ? `*Cor:* ${corTelhaSelect.value}` : ''}<br>
${telhaSelecionada.modelo === "CUMEEIRAS / CAPOTES" && corCumeeiraSelect.value ? `*Cor:* ${corCumeeiraSelect.value}` : ''}<br>
*Custo das telhas:* R$ ${formatarPreco(custoTelhasComDesconto)}<br><br>
${incluirParafusoCheckbox.checked ? `*Quantidade de kits de parafusos*: ${quantidadeKitsParafusos}<br>
*Custo dos parafusos:* R$ ${formatarPreco(custoParafusosComDesconto)}<br><br>` : ''}
<strong> ${frete === "Retirar na loja" ? frete : (frete === 0 ? '*+ Frete Grátis*' : `+ *R$ ${formatarPreco(frete)} de frete*`)} <br>
*VALOR TOTAL: R$ ${descontoTelhaCheckbox.checked || descontoParafusoCheckbox.checked ? formatarPreco(custoTotalComDesconto) : formatarPreco(custoTotalOriginal)}* </strong> 
<br><br>

<strong> *PAGAMENTO: A vista* </strong> <br><br>

<h3> *ENDEREÇO PARA ENTREGA ⬇️* </h3>

<strong> *Cidade:*  </strong> <br>
<strong> *Rua:* </strong> <br>
<strong> *Bairro:* </strong> <br>
<strong> *Contato:* </strong>`;

        orcamentoDiv.innerHTML = orcamentoTexto;
        resultadoDiv.style.display = 'none';
        orcamentoDiv.style.display = 'block';
        pedidoDiv.style.display = 'none';
        copiarTextoButton.style.display = 'block';
        resetarButton.style.display = 'block';
    }

    function fecharPedido() {
        const { quantidadeTelhas, custoTelhasComDesconto, frete, custoTotalOriginal, custoTotalComDesconto, telhaSelecionada, quantidadeKitsParafusos, custoParafusosComDesconto } = calcular();
        const pedidoForm = `
            <label for="nomeCliente"><strong>Nome do Cliente:</strong></label>
            <input type="text" id="nomeCliente">

            <br><br>

            <label for="tipoDocumento"><strong>Tipo de Documento:</strong></label>
            <select id="tipoDocumento">
                <option value="cpf">CPF</option>
                <option value="cnpj">CNPJ</option>
            </select>

            <br><br>

            <label for="documento"><strong>Documento:</strong></label>
            <input type="text" id="documento">

            <br><br>

            <label for="formaPagamento"><strong>Forma de Pagamento:</strong></label>
            <input type="text" id="formaPagamento">

            <br><br>

            <label for="cidadeEntrega"><strong>Cidade:</strong></label>
            <input type="text" id="cidadeEntrega">

            <br><br>

            <label for="ruaEntrega"><strong>Rua:</strong></label>
            <input type="text" id="ruaEntrega">

            <br><br>

            <label for="bairroEntrega"><strong>Bairro:</strong></label>
            <input type="text" id="bairroEntrega">

            <br><br>

            <label for="contatoEntrega"><strong>Contato:</strong></label>
            <input type="text" id="contatoEntrega">

            <br><br>

            <button id="confirmarPedido">Confirmar Pedido</button>
        `;

        pedidoDiv.innerHTML = pedidoForm;
        resultadoDiv.style.display = 'none';
        orcamentoDiv.style.display = 'none';
        pedidoDiv.style.display = 'block';
        copiarTextoButton.style.display = 'block';

        document.getElementById('confirmarPedido').addEventListener('click', () => {
            const nomeCliente = document.getElementById('nomeCliente').value;
            const tipoDocumento = document.getElementById('tipoDocumento').value;
            const documento = document.getElementById('documento').value;
            const formaPagamento = document.getElementById('formaPagamento').value;
            const cidadeEntrega = document.getElementById('cidadeEntrega').value;
            const ruaEntrega = document.getElementById('ruaEntrega').value;
            const bairroEntrega = document.getElementById('bairroEntrega').value;
            const contatoEntrega = document.getElementById('contatoEntrega').value;

            const pedidoTexto = `
                <h4>🧡SÓ AQUI💚<br>
                NA DISTRIBUIDORA EL SHADAY <br>
                VOCÊ TEM A OFERTA QUE PROCURA!🤭</h4> <br>

                <strong> NOME DO CLIENTE: ${nomeCliente} </strong> <br>
                <strong> ${tipoDocumento.toUpperCase()}: ${documento} </strong>

                <br><br>

                ORÇAMENTO: <br>
                *Quantidade de telhas:*  ${quantidadeTelhas} <br>
                *Modelo das telhas:* ${telhaSelecionada.modelo} - ${telhaSelecionada.tamanho.join(' x ')}m<br>
                ${telhaSelecionada.modelo !== "PLACA PVC 3D" && corTelhaSelect.value ? `*Cor:* ${corTelhaSelect.value}` : ''}<br>
                ${telhaSelecionada.modelo === "CUMEEIRAS / CAPOTES" && corCumeeiraSelect.value ? `*Cor:* ${corCumeeiraSelect.value}` : ''}<br>
                *Custo das telhas:* R$ ${formatarPreco(custoTelhasComDesconto)}<br>
                ${incluirParafusoCheckbox.checked ? `<br> *Quantidade de kits de parafusos:* ${quantidadeKitsParafusos}<br>
                *Custo dos parafusos:* R$ ${formatarPreco(custoParafusosComDesconto)}<br><br>` : ''}
                <strong> ${frete === "Retirar na loja" ? frete : (frete === 0 ? '*+ Frete Grátis*' : `*+ R$ ${formatarPreco(frete)} de frete*`)} <br>
                *VALOR TOTAL: R$ ${descontoTelhaCheckbox.checked || descontoParafusoCheckbox.checked ? formatarPreco(custoTotalComDesconto) : formatarPreco(custoTotalOriginal)}* </strong> 
                <br><br>

                <strong> *PAGAMENTO:* ${formaPagamento}</strong> <br><br>

                <h3> *ENDEREÇO PARA ENTREGA* ⬇️ </h3>

                <strong> *Cidade:* ${cidadeEntrega} </strong> <br>
                <strong> *Rua:* ${ruaEntrega} </strong> <br>
                <strong> *Bairro:* ${bairroEntrega} </strong> <br>
                <strong> *Contato:* ${contatoEntrega} </strong>`;

            pedidoDiv.innerHTML = pedidoTexto;
        });
    }

    function mostrarAlertaTextoCopiado() {
        const alertaDiv = document.createElement('div');
        alertaDiv.className = 'alerta-copiado';
        alertaDiv.innerHTML = `
            <p>📋 Conteúdo copiado para a área de transferência! 📋</p>
        `;
        document.body.appendChild(alertaDiv);

        if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
            alertaDiv.style.width = '80%';
            alertaDiv.style.maxWidth = '300px';
            alertaDiv.style.top = '50%';
            alertaDiv.style.transform = 'translate(-50%, -50%)';
        }

        document.body.style.pointerEvents = 'none';
        setTimeout(() => {
            alertaDiv.remove();
            document.body.style.pointerEvents = 'auto';
        }, 2000);

        if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
            alertaDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    function copiarTexto() {
        const texto = orcamentoDiv.style.display === 'block' ? orcamentoDiv.innerText : pedidoDiv.innerText;
        navigator.clipboard.writeText(texto).then(() => {
            mostrarAlertaTextoCopiado();
        }).catch(err => {
            console.error('Erro ao copiar texto: ', err);
        });
    }

    copiarTextoButton.addEventListener('click', copiarTexto);

    const resetarButton = document.getElementById('resetar');

    function resetar() {
        location.reload();
        window.scrollTo(0, 0);
    }

    resetarButton.addEventListener('click', resetar);

    function mostrarErro(campo, mensagem) {
        const erroDiv = document.createElement('div');
        erroDiv.className = 'erro';
        erroDiv.textContent = mensagem;
        campo.insertAdjacentElement('afterend', erroDiv);
        campo.classList.add('erro-campo');
        campo.scrollIntoView({ behavior: 'smooth', block: 'center' });

        campo.addEventListener('input', () => {
            erroDiv.remove();
            campo.classList.remove('erro-campo');
        });
    }

    function limparErros() {
        document.querySelectorAll('.erro').forEach(erro => erro.remove());
        document.querySelectorAll('.erro-campo').forEach(campo => campo.classList.remove('erro-campo'));
    }

    function validarCamposObrigatorios() {
        limparErros();
        let valido = true;

        if (!regionSelect.value) {
            mostrarErro(regionSelect, 'Por favor, selecione um catálogo.');
            valido = false;
        }
        if (!routeSelect.value) {
            mostrarErro(routeSelect, 'Por favor, selecione uma rota.');
            valido = false;
        }
        if (!citySelect.value && routeSelect.value !== "Rota RN") {
            mostrarErro(citySelect, 'Por favor, selecione uma cidade.');
            valido = false;
        }
        if (!tipoTelhaSelect.value) {
            mostrarErro(tipoTelhaSelect, 'Por favor, selecione o modelo de telha.');
            valido = false;
        }
        if (!tipoTelhadoSelect.value) {
            mostrarErro(tipoTelhadoSelect, 'Por favor, selecione o tipo de telhado.');
            valido = false;
        }
        if (!larguraInput.value && !quantidadeTelhasInput.value) {
            mostrarErro(larguraInput, 'Por favor, preencha a largura ou a quantidade de telhas.');
            valido = false;
        }
        if (!comprimentoInput.value && !quantidadeTelhasInput.value) {
            mostrarErro(comprimentoInput, 'Por favor, preencha o comprimento ou a quantidade de telhas.');
            valido = false;
        }
        return valido;
    }

    const calcularButton = document.getElementById('calcular');
    const fazerOrcamentoButton = document.getElementById('fazerOrcamento');
    const fecharPedidoButton = document.getElementById('fecharPedido');

    calcularButton.addEventListener('click', () => {
        if (validarCamposObrigatorios()) {
            calcular();
            resetarButton.style.display = 'block';
            copiarTextoButton.style.display = 'none';
        }
    });

    fazerOrcamentoButton.addEventListener('click', () => {
        if (validarCamposObrigatorios()) {
            fazerOrcamento();
        }
    });

    fecharPedidoButton.addEventListener('click', () => {
        if (validarCamposObrigatorios()) {
            fecharPedido();
        }
    });
});