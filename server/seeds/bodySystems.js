const bodySystems = [
  {
    key: "muscular",
    title: "Muscular system",
    image: "/resources/body_muscle.png",
    description: "Skeletal muscles work with the bones to move the body. They also help maintain posture and produce heat.",
    facts: [
      "Many skeletal muscles attach to bones by tendons.",
      "Muscles usually work in pairs to move a joint in opposite directions."
    ],
    parts: [
      {
        partName: "Biceps brachii",
        markerPosition: { top: "28%", left: "35%" }
      }
    ]
  },
  {
    key: "skeletal",
    title: "Skeletal system",
    image: "/resources/body_skeleton.png",
    description: "The skeleton supports the body, protects delicate organs, and provides attachment points that muscles use for movement.",
    facts: [
      "The adult human skeleton typically has 206 bones.",
      "Bones are living tissue that continually renews and repairs itself."
    ],
    parts: [
      {
        partName: "Skull",
        markerPosition: { top: "7%", left: "50%" }
      },
      {
        partName: "Rib cage",
        markerPosition: { top: "24%", left: "50%" }
      }
    ]
  },
  {
    key: "digestive",
    title: "Digestive system",
    image: "/resources/system_digestive.png",
    description: "The digestive system breaks food into smaller substances the body can absorb and use for energy, growth, and repair.",
    facts: [
      "Digestion begins in the mouth, before food reaches the stomach.",
      "The digestive tract includes the stomach and the small and large intestines."
    ],
    parts: [
      {
        partName: "Stomach",
        markerPosition: { top: "39%", left: "54%" }
      },
      {
        partName: "Liver",
        markerPosition: { top: "36%", left: "40%" }
      }
    ]
  },
  {
    key: "cardiovascular",
    title: "Cardiovascular system",
    image: "/resources/system_circulatory.png",
    description: "The cardiovascular system circulates blood throughout the body, delivering oxygen and nutrients while carrying away waste products.",
    facts: [
      "The heart and blood vessels form the main parts of the circulatory system.",
      "Blood travels through arteries, capillaries, and veins."
    ],
    parts: [
      {
        partName: "Heart",
        markerPosition: { top: "25%", left: "54%" }
      },
      {
        partName: "Lungs",
        markerPosition: { top: "23%", left: "42%" }
      }
    ]
  },
  {
    key: "nervous",
    title: "Nervous system",
    image: "/resources/system_nervous.png",
    description: "The nervous system receives information, processes it, and sends signals that help coordinate movement, sensation, and body functions.",
    facts: [
      "The brain and spinal cord make up the central nervous system.",
      "Nerves connect the central nervous system with the rest of the body."
    ],
    parts: [
      {
        partName: "Brain",
        markerPosition: { top: "7%", left: "50%" }
      },
      {
        partName: "Spinal cord",
        markerPosition: { top: "29%", left: "50%" }
      }
    ]
  }
];

export default bodySystems;