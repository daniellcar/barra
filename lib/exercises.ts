import type { Exercise } from "./types";

export const DEFAULT_EXERCISES: Exercise[] = [
  // Peito
  { id: "supino-reto-barra", name: "Supino reto com barra", muscleGroup: "peito", equipment: "Barra" },
  { id: "supino-reto-halter", name: "Supino reto com halteres", muscleGroup: "peito", equipment: "Halteres" },
  { id: "supino-inclinado-barra", name: "Supino inclinado com barra", muscleGroup: "peito", equipment: "Barra" },
  { id: "supino-inclinado-halter", name: "Supino inclinado com halteres", muscleGroup: "peito", equipment: "Halteres" },
  { id: "supino-declinado", name: "Supino declinado", muscleGroup: "peito", equipment: "Barra" },
  { id: "crucifixo-halter", name: "Crucifixo com halteres", muscleGroup: "peito", equipment: "Halteres" },
  { id: "crossover", name: "Crossover", muscleGroup: "peito", equipment: "Polia" },
  { id: "peck-deck", name: "Peck deck (voador)", muscleGroup: "peito", equipment: "Máquina" },
  { id: "flexao", name: "Flexão de braço", muscleGroup: "peito", equipment: "Peso corporal" },

  // Costas
  { id: "barra-fixa", name: "Barra fixa", muscleGroup: "costas", equipment: "Peso corporal" },
  { id: "puxada-frente", name: "Puxada na frente", muscleGroup: "costas", equipment: "Polia" },
  { id: "puxada-atras", name: "Puxada atrás da nuca", muscleGroup: "costas", equipment: "Polia" },
  { id: "remada-curvada-barra", name: "Remada curvada com barra", muscleGroup: "costas", equipment: "Barra" },
  { id: "remada-baixa", name: "Remada baixa", muscleGroup: "costas", equipment: "Polia" },
  { id: "remada-cavalinho", name: "Remada cavalinho", muscleGroup: "costas", equipment: "Máquina" },
  { id: "remada-unilateral", name: "Remada unilateral com halter", muscleGroup: "costas", equipment: "Halter" },
  { id: "levantamento-terra", name: "Levantamento terra", muscleGroup: "costas", equipment: "Barra" },
  { id: "pulldown", name: "Pulldown reto", muscleGroup: "costas", equipment: "Polia" },

  // Pernas
  { id: "agachamento-livre", name: "Agachamento livre", muscleGroup: "pernas", equipment: "Barra" },
  { id: "agachamento-smith", name: "Agachamento no Smith", muscleGroup: "pernas", equipment: "Smith" },
  { id: "leg-press-45", name: "Leg press 45°", muscleGroup: "pernas", equipment: "Máquina" },
  { id: "leg-press-horizontal", name: "Leg press horizontal", muscleGroup: "pernas", equipment: "Máquina" },
  { id: "cadeira-extensora", name: "Cadeira extensora", muscleGroup: "pernas", equipment: "Máquina" },
  { id: "cadeira-flexora", name: "Cadeira flexora", muscleGroup: "pernas", equipment: "Máquina" },
  { id: "mesa-flexora", name: "Mesa flexora", muscleGroup: "pernas", equipment: "Máquina" },
  { id: "stiff", name: "Stiff", muscleGroup: "pernas", equipment: "Barra" },
  { id: "afundo", name: "Afundo", muscleGroup: "pernas", equipment: "Halteres" },
  { id: "bulgaro", name: "Agachamento búlgaro", muscleGroup: "pernas", equipment: "Halteres" },
  { id: "hack", name: "Hack squat", muscleGroup: "pernas", equipment: "Máquina" },

  // Ombros
  { id: "desenvolvimento-barra", name: "Desenvolvimento com barra", muscleGroup: "ombros", equipment: "Barra" },
  { id: "desenvolvimento-halter", name: "Desenvolvimento com halteres", muscleGroup: "ombros", equipment: "Halteres" },
  { id: "elevacao-lateral", name: "Elevação lateral", muscleGroup: "ombros", equipment: "Halteres" },
  { id: "elevacao-frontal", name: "Elevação frontal", muscleGroup: "ombros", equipment: "Halteres" },
  { id: "crucifixo-inverso", name: "Crucifixo inverso", muscleGroup: "ombros", equipment: "Halteres" },
  { id: "encolhimento", name: "Encolhimento", muscleGroup: "ombros", equipment: "Halteres" },
  { id: "arnold-press", name: "Arnold press", muscleGroup: "ombros", equipment: "Halteres" },
  { id: "remada-alta", name: "Remada alta", muscleGroup: "ombros", equipment: "Barra" },

  // Bíceps
  { id: "rosca-direta-barra", name: "Rosca direta com barra", muscleGroup: "biceps", equipment: "Barra" },
  { id: "rosca-direta-halter", name: "Rosca direta com halteres", muscleGroup: "biceps", equipment: "Halteres" },
  { id: "rosca-alternada", name: "Rosca alternada", muscleGroup: "biceps", equipment: "Halteres" },
  { id: "rosca-martelo", name: "Rosca martelo", muscleGroup: "biceps", equipment: "Halteres" },
  { id: "rosca-scott", name: "Rosca scott", muscleGroup: "biceps", equipment: "Banco" },
  { id: "rosca-concentrada", name: "Rosca concentrada", muscleGroup: "biceps", equipment: "Halter" },
  { id: "rosca-21", name: "Rosca 21", muscleGroup: "biceps", equipment: "Barra" },

  // Tríceps
  { id: "triceps-corda", name: "Tríceps na corda", muscleGroup: "triceps", equipment: "Polia" },
  { id: "triceps-barra", name: "Tríceps na barra", muscleGroup: "triceps", equipment: "Polia" },
  { id: "triceps-frances", name: "Tríceps francês", muscleGroup: "triceps", equipment: "Halteres" },
  { id: "triceps-testa", name: "Tríceps testa", muscleGroup: "triceps", equipment: "Barra" },
  { id: "supino-fechado", name: "Supino fechado", muscleGroup: "triceps", equipment: "Barra" },
  { id: "mergulho", name: "Mergulho (paralelas)", muscleGroup: "triceps", equipment: "Peso corporal" },
  { id: "triceps-coice", name: "Tríceps coice", muscleGroup: "triceps", equipment: "Halter" },

  // Abdômen
  { id: "abdominal-supra", name: "Abdominal supra", muscleGroup: "abdomen", equipment: "Peso corporal" },
  { id: "abdominal-infra", name: "Abdominal infra", muscleGroup: "abdomen", equipment: "Peso corporal" },
  { id: "prancha", name: "Prancha", muscleGroup: "abdomen", equipment: "Peso corporal" },
  { id: "abdominal-maquina", name: "Abdominal na máquina", muscleGroup: "abdomen", equipment: "Máquina" },
  { id: "elevacao-pernas", name: "Elevação de pernas", muscleGroup: "abdomen", equipment: "Peso corporal" },
  { id: "russian-twist", name: "Russian twist", muscleGroup: "abdomen", equipment: "Halter" },

  // Glúteos
  { id: "elevacao-pelvica", name: "Elevação pélvica", muscleGroup: "gluteos", equipment: "Barra" },
  { id: "hip-thrust", name: "Hip thrust", muscleGroup: "gluteos", equipment: "Barra" },
  { id: "gluteo-quatro-apoios", name: "Glúteo 4 apoios", muscleGroup: "gluteos", equipment: "Caneleira" },
  { id: "abdutora", name: "Cadeira abdutora", muscleGroup: "gluteos", equipment: "Máquina" },
  { id: "adutora", name: "Cadeira adutora", muscleGroup: "gluteos", equipment: "Máquina" },

  // Panturrilha
  { id: "panturrilha-em-pe", name: "Panturrilha em pé", muscleGroup: "panturrilha", equipment: "Máquina" },
  { id: "panturrilha-sentado", name: "Panturrilha sentado", muscleGroup: "panturrilha", equipment: "Máquina" },
  { id: "panturrilha-leg", name: "Panturrilha no leg press", muscleGroup: "panturrilha", equipment: "Máquina" },

  // Antebraço
  { id: "rosca-punho", name: "Rosca de punho", muscleGroup: "antebraco", equipment: "Barra" },
  { id: "rosca-punho-inversa", name: "Rosca de punho inversa", muscleGroup: "antebraco", equipment: "Barra" },

  // Cardio
  { id: "esteira", name: "Esteira", muscleGroup: "cardio", equipment: "Aeróbico" },
  { id: "bike", name: "Bicicleta ergométrica", muscleGroup: "cardio", equipment: "Aeróbico" },
  { id: "eliptico", name: "Elíptico", muscleGroup: "cardio", equipment: "Aeróbico" },
];
