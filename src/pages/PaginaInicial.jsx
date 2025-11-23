import React from 'react';
import SecaoHero from './LandingPage/componentes/SecaoHero';
import SecaoFuncionalidades from './LandingPage/componentes/SecaoFuncionalidades';
import SecaoTiposNegocios from './LandingPage/componentes/SecaoTiposNegocios';
import SecaoCTA from './LandingPage/componentes/SecaoCTA';
import Rodape from './LandingPage/componentes/Rodape';
import './PaginaInicial.css';

const PaginaInicial = () => {
  return (
    <div className="pagina-inicial">
      <SecaoHero />
      <SecaoFuncionalidades />
      <SecaoTiposNegocios />
      <SecaoCTA />
      <Rodape />
    </div>
  );
};

export default PaginaInicial;
