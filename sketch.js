function setup() {
  createCanvas(400, 400);
}
// Variáveis para o microfone e reconhecimento de voz
let mic;
let fft;
let recognizer;
let textoReconhecido = "Fale algo...";
let finalTranscript = "";
let corTexto;

// Configuração inicial
function setup() {
  createCanvas(800, 400);
  background(30);
  
  // Inicializar cor aleatória
  corTexto = color(random(255), random(255), random(255));
  
  // Configurar microfone
  mic = new p5.AudioIn();
  mic.start();
  
  // Configurar FFT para análise de áudio
  fft = new p5.FFT();
  fft.setInput(mic);
  
  // Configurar reconhecimento de voz (Web Speech API)
  setupSpeechRecognition();
  
  // Instruções
  textSize(14);
  fill(255);
  text("Pressione ESPAÇO para mudar a cor do texto", 20, 50);
  text("Fale algo no microfone...", 20, 70);
}

function draw() {
  // Limpar fundo com transparência para efeito de fade
  background(30, 30, 30, 50);
  
  // Analisar o volume do microfone
  let vol = mic.getLevel();
  
  // Desenhar visualização do volume
  drawVolumeVisualization(vol);
  
  // Desenhar o texto reconhecido
  drawTextWithColor();
}

function drawVolumeVisualization(vol) {
  // Desenhar barras de volume
  push();
  translate(20, 350);
  
  // Barra de volume
  fill(100);
  noStroke();
  rect(0, 0, 300, 20);
  
  // Nível atual
  fill(0, 255, 0);
  let barWidth = map(vol, 0, 0.1, 0, 300);
  barWidth = constrain(barWidth, 0, 300);
  rect(0, 0, barWidth, 20);
  
  // Análise FFT
  let spectrum = fft.analyze();
  
  // Desenhar espectro de frequências
  translate(350, 0);
  for (let i = 0; i < spectrum.length; i += 10) {
    let y = map(spectrum[i], 0, 255, 0, 100);
    fill(random(100, 255), random(100, 255), random(100, 255));
    rect(i, 0, 8, -y);
  }
  
  pop();
}

function drawTextWithColor() {
  // Texto principal
  textSize(24);
  textAlign(CENTER, CENTER);
  fill(corTexto);
  
  // Dividir o texto em linhas para melhor visualização
  let palavras = finalTranscript.split(' ');
  let linhas = [];
  let linhaAtual = "";
  
  for (let palavra of palavras) {
    let testLinha = linhaAtual + " " + palavra;
    if (textWidth(testLinha) < 600) {
      linhaAtual = testLinha;
    } else {
      linhas.push(linhaAtual);
      linhaAtual = palavra;
    }
  }
  linhas.push(linhaAtual);
  
  // Desenhar cada linha
  let y = 150;
  for (let linha of linhas) {
    if (linha.trim() !== "") {
      text(linha, width/2, y);
      y += 30;
    }
  }
  
  // Desenhar instrução de reconhecimento ativo
  textSize(12);
  fill(200);
  text("A ouvir... (diga algo)", width/2, height - 50);
}

function setupSpeechRecognition() {
  // Verificar se o navegador suporta reconhecimento de voz
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognizer = new SpeechRecognition();
    
    // Configurações
    recognizer.continuous = true;
    recognizer.interimResults = true;
    recognizer.lang = 'pt-PT'; // Português de Portugal (pode alterar)
    
    // Evento quando há resultados
    recognizer.onresult = function(event) {
      let interimTranscript = '';
      finalTranscript = '';
      
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' ';
        } else {
          interimTranscript += transcript;
        }
      }
      
      // Atualizar texto
      if (finalTranscript !== '') {
        textoReconhecido = finalTranscript;
      }
    };
    
    // Iniciar reconhecimento
    recognizer.start();
    
    // Reiniciar se parar
    recognizer.onend = function() {
      recognizer.start();
    };
    
  } else {
    console.log("Reconhecimento de voz não suportado");
    textoReconhecido = "Reconhecimento de voz não suportado neste navegador";
  }
}

function keyPressed() {
  // Quando a barra de espaço for pressionada
  if (key === ' ') {
    // Mudar para uma cor aleatória
    corTexto = color(random(255), random(255), random(255));
    
    // Feedback visual
    fill(255);
    textSize(12);
    text("Cor alterada!", width/2, 100);
  }
}

// Função para parar o microfone quando o programa é fechado
function windowResized() {
  resizeCanvas(800, 400);
}

function draw() {
  background(220);
}