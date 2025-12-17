import Button from "@/components/Button";
import {
  CHOOSEUS_SECTION,
  CHOOSEUS_GRID,
  CHOOSEUS_TITLE,
  CHOOSEUS_CARD_TITLE,
  CHOOSEUS_CARD_TEXT,
} from "@/utils/tailwind-variables";

const cards = [
  {
    title: "Luxury facilities",
    text: "The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.",
  },
  {
    title: "Expert team",
    text: "Our team is highly skilled and experienced, ensuring top-notch service and support for your workspace needs.",
  },
  {
    title: "Flexible solutions",
    text: "We provide customized solutions to suit your unique requirements, making your experience hassle-free.",
  },
];

const ChooseUs = () => {
  return (
    <section className={CHOOSEUS_SECTION}>
      <div className={CHOOSEUS_GRID}>
        <div className={CHOOSEUS_TITLE}>
          Why <br /> Choosing Us
        </div>

        {cards.map((card, idx) => (
          <div key={idx}>
            <h3 className={CHOOSEUS_CARD_TITLE}>{card.title}</h3>
            <p className={CHOOSEUS_CARD_TEXT}>{card.text}</p>
            <Button text="More Info" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ChooseUs;
