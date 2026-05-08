import { useState } from "react";
import { createOffer } from "../services/offerService";

function Offers({ skills }) {
  const [offers, setOffers] = useState([]);
  const [description, setDescription] = useState("");
  const [skill, setSkill] = useState("");

  const addOffer = async () => {
    if (description === "" || skill === "") {
      alert("Completa todos los campos");
      return;
    }

    const nueva = {
      id: Date.now(),
      skill,
      description,
    };

    const created = await createOffer(nueva);

    setOffers([...offers, created]);
    setDescription("");
    setSkill("");
  };

  return (
    <div>
      <h2>Mis ofertas</h2>

      <select value={skill} onChange={(e) => setSkill(e.target.value)}>
        <option value="">Selecciona una habilidad</option>
        {skills.map((s) => (
          <option key={s.id} value={s.name}>
            {s.name}
          </option>
        ))}
      </select>

      <br /><br />

      <input
        type="text"
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={addOffer}>Crear oferta</button>

      <ul>
        {offers.map((offer) => (
          <li key={offer.id}>
            {offer.skill} - {offer.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Offers;