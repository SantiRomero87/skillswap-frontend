import { createSkill } from "../services/skillService";
import { useState } from "react";

function Skills({ skills, setSkills }) {
  const [newSkill, setNewSkill] = useState("");

  const addSkill = async () => {
    if (newSkill === "") {
      alert("Escribe una habilidad");
      return;
    }

    const nueva = {
      id: Date.now(),
      name: newSkill,
    };

    const created = await createSkill(nueva);

    setSkills([...skills, created]);
    setNewSkill("");
  };

  return (
    <div>
      <h2>Mis habilidades</h2>

      <input
        type="text"
        placeholder="Nueva habilidad"
        value={newSkill}
        onChange={(e) => setNewSkill(e.target.value)}
      />

      <button onClick={addSkill}>Añadir</button>

      <ul>
        {skills.map((skill) => (
          <li key={skill.id}>{skill.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Skills;