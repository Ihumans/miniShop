import Card from "./Card";

export default function Cards(props) {
  return (
    <div className="w-full mb-[30px] h-[345px] flex gap-x-[20px] overflow-x-auto p-[30px]">
      {props.cards.map((card, index) => {
        const { title, image, location, price, rate, status } = card;
        return (
          <Card
            key={index}
            image={image}
            title={title}
            location={location}
            price={price}
            rate={rate}
            status={status}
          />
        );
      })}
    </div>
  );
}
