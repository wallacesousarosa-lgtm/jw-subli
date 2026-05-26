import React, { useState } from "react";

import "./App.css";
import banner from "./assets/cabecario.jpg";

function App() {

  const [imagemAtual, setImagemAtual] = useState(null);

  const [zoom, setZoom] = useState(1);

  const [posicao, setPosicao] = useState({
    x: 0,
    y: 0
  });

  const [arrastando, setArrastando] = useState(false);

  const [inicio, setInicio] = useState({
    x: 0,
    y: 0
  });

  const [moveu, setMoveu] = useState(false);

  /* IMAGENS */

  const camisas = Array.from(
    { length: 21 },
    (_, i) => `/camisas/camisa${i + 1}.jpg`
  );

  const canecas = Array.from(
    { length: 17 },
    (_, i) => `/canecas/caneca${i + 1}.jpg`
  );

  const brindes = Array.from(
    { length: 16 },
    (_, i) => `/outros-brindes/brinde${i + 1}.jpg`
  );

  /* INICIAR ARRASTE */

  const iniciarArraste = (e) => {

    if (zoom > 1) {

      setArrastando(true);

      setInicio({
        x: e.clientX - posicao.x,
        y: e.clientY - posicao.y
      });

    }

  };

  /* MOVIMENTO */

  const movendo = (e) => {

    if (!arrastando) return;

    setPosicao({
      x: e.clientX - inicio.x,
      y: e.clientY - inicio.y
    });

    setMoveu(true);

  };

  /* FINALIZAR */

  const finalizarArraste = () => {
    setArrastando(false);
  };

  return (

    <div>

      {/* BANNER */}

      <img
        src={banner}
        alt="JW Sublimação"
        className="banner"
      />

      {/* MENU */}

      <div className="menu">

        <a href="#camisas">Camisas</a>

        <a href="#canecas">Canecas</a>

        <a href="#brindes">Outros Brindes</a>

        <a href="#contato">Contato</a>

      </div>

      {/* CAMISAS */}

      <section id="camisas" className="categoria">

        <h2>Camisas</h2>

        <div className="galeria">

          {camisas.map((imagem, index) => (

            <div className="produto" key={index}>

              <img
                src={imagem}
                alt={`Camisa ${index + 1}`}

                onClick={() => {

                  setImagemAtual(imagem);

                  setZoom(1);

                  setPosicao({
                    x: 0,
                    y: 0
                  });

                }}
              />

            </div>

          ))}

        </div>

      </section>

      {/* CANECAS */}

      <section id="canecas" className="categoria">

        <h2>Canecas</h2>

        <div className="galeria">

          {canecas.map((imagem, index) => (

            <div className="produto" key={index}>

              <img
                src={imagem}
                alt={`Caneca ${index + 1}`}

                onClick={() => {

                  setImagemAtual(imagem);

                  setZoom(1);

                  setPosicao({
                    x: 0,
                    y: 0
                  });

                }}
              />

            </div>

          ))}

        </div>

      </section>

      {/* BRINDES */}

      <section id="brindes" className="categoria">

        <h2>Outros Brindes</h2>

        <div className="galeria">

          {brindes.map((imagem, index) => (

            <div className="produto" key={index}>

              <img
                src={imagem}
                alt={`Brinde ${index + 1}`}

                onClick={() => {

                  setImagemAtual(imagem);

                  setZoom(1);

                  setPosicao({
                    x: 0,
                    y: 0
                  });

                }}
              />

            </div>

          ))}

        </div>

      </section>

      {/* CONTATO */}

      <section id="contato" className="contato">

        <h2>Solicite seu orçamento</h2>

        <div className="cards-contato">

          <div className="card-contato">

            <h3>Camisas</h3>

            <p>
              Personalização para eventos,
              empresas e presentes.
            </p>

            <a
              href="https://wa.me/5521985990287"
              target="_blank"
              rel="noreferrer"
            >
              Pedir orçamento
            </a>

          </div>

          <div className="card-contato">

            <h3>Canecas</h3>

            <p>
              Canecas personalizadas com
              estampas exclusivas.
            </p>

            <a
              href="https://wa.me/5521985990287"
              target="_blank"
              rel="noreferrer"
            >
              Pedir orçamento
            </a>

          </div>

          <div className="card-contato">

            <h3>Outros Brindes</h3>

            <p>
              Diversos brindes personalizados
              para festas e empresas.
            </p>

            <a
              href="https://wa.me/5521985990287"
              target="_blank"
              rel="noreferrer"
            >
              Pedir orçamento
            </a>

          </div>

        </div>

      </section>

      {/* MODAL */}

      {imagemAtual && (

        <div
          className="modal"
          onMouseMove={movendo}
          onMouseUp={finalizarArraste}
          onMouseLeave={finalizarArraste}
        >

          <button
            className="fechar"
            onClick={() => {

              setImagemAtual(null);

              setZoom(1);

              setPosicao({
                x: 0,
                y: 0
              });

            }}
          >
            X
          </button>

<img
  src={imagemAtual}
  alt="Imagem ampliada"
  className="imagem-modal"

  onClick={() => {

  if (moveu) {

    setMoveu(false);

    return;

  }

    if (zoom === 1) {

      setZoom(2);

    } else {

      setZoom(1);

      setPosicao({
        x: 0,
        y: 0
      });

    }

  }}

  onMouseDown={(e) => {

    if (zoom > 1) {

      setArrastando(true);

      setInicio({
        x: e.clientX - posicao.x,
        y: e.clientY - posicao.y
      });

    }

  }}

  onMouseMove={(e) => {

    if (!arrastando) return;

    setPosicao({
      x: e.clientX - inicio.x,
      y: e.clientY - inicio.y
    });

  }}

  onMouseUp={() => {
    setArrastando(false);
  }}

  onMouseLeave={() => {
    setArrastando(false);
  }}

  draggable={false}

  style={{
    transform:
      `translate(${posicao.x}px, ${posicao.y}px) scale(${zoom})`
  }}
/>

        </div>

      )}

    </div>

  );

}

export default App;