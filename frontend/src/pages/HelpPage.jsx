import React from 'react';
import './HelpPage.css';

function HelpPage() {
  return (
    <div className="help-page-container">
      <div className="help-card">
        <h1>Centru de Ajutor</h1>
        <p className="subtitle">Un scurt ghid pentru utilizarea aplicației.</p>

        <div className="help-section passenger-section">
          <h2>🧑‍✈️ Pentru Pasageri</h2>
          <ol>
            <li>
              <strong>Caută o cursă:</strong> Mergi la pagina <em>Caută o cursă</em> din meniul lateral.
            </li>
            <li>
              <strong>Alege traseul:</strong> Introdu adresa de <em>Plecare</em> și <em>Destinație</em> în formular. Poți folosi butonul 📍 pentru a te localiza automat.
            </li>
            <li>
              <strong>Verifică prețul:</strong> Așteaptă câteva secunde după ce ai scris adresele. Harta va afișa traseul, iar meniul îți va arăta prețul estimat.
            </li>
            <li>
              <strong>Comandă:</strong> Apasă butonul <em>Solicită Acum</em>. Comanda va fi trimisă către șoferii activi.
            </li>
            <li>
              <strong>Istoric:</strong> Poți vedea toate călătoriile tale anterioare în secțiunea <em>Istoric Curse</em>.
            </li>
            <li>
              <strong>Editare Profil:</strong> În <em>Contul meu</em> îți poți vedea informațiile personale și le poți modifica.
            </li>
            <li>
              <strong>Deconectare:</strong> Pentru a te deconecta, apasă butonul <em>Deconectare</em> din <em>Contul meu</em>.
            </li>
          </ol>
        </div>

        <div className="help-section driver-section">
          <h2>🚖 Pentru Șoferi</h2>
          <ol>
            <li>
              <strong>Activează disponibilitatea:</strong> Mergi la <em>Panou Șofer</em> și apasă butonul <em>🟢 ONLINE</em>. Doar atunci vei putea primi comenzi.
            </li>
            <li>
              <strong>Așteaptă comenzi:</strong> Rămâi pe pagină. Când un pasager solicită o cursă, vei primi automat o notificare.
            </li>
            <li>
              <strong>Acceptă cursa:</strong> Apasă <em>OK</em> pe notificare pentru a prelua cursa. Vei fi redirecționat automat către tabloul de bord al cursei.
            </li>
            <li>
              <strong>Sfârșit tură:</strong> Când vrei să nu mai primești curse, apasă butonul <em>🔴 OFFLINE</em> din <em>Panou Șofer</em>.
            </li>
            <li>
              <strong>Istoric:</strong> Poți vedea toate cursele efectuate anterior în secțiunea <em>Istoric Curse</em>.
            </li>
            <li>
              <strong>Editare Profil:</strong> În <em>Contul meu</em> îți poți vedea informațiile personale și le poți modifica.
            </li>
            <li>
              <strong>Deconectare:</strong> Pentru a te deconecta, apasă butonul <em>Deconectare</em> din <em>Contul meu</em>.
            </li>
          </ol>
        </div>

        <div className="contact-section">
          <h3>Ai nevoie de mai mult ajutor?</h3>
          <p>Contactează echipa noastră de suport la <a href="mailto:alexcipri21@gmail.com">support@quickridesharing.com</a></p>
        </div>
      </div>
    </div>
  );
}

export default HelpPage;