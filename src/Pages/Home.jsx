import Banner from "../components/Banner";
import Cards from "../components/Cards";
import Info from "../components/Info";

const data = {
  infoTitle: "Online Experiences",
  infoText:
    "Join unique interactive activities led by one-of-a-kind hosts—all without leaving home.",
  cards: [
    {
      title: "Life lessons with Katie Zaferes",
      image: "./swim.png",
      rate: {
        rated: 5.0,
        rateCount: 6,
      },
      location: "USA",
      price: "136",
      status: "SOLD OUT",
    },
    {
      title: "Learn wedding photography",
      image: "./wedding.jpg",
      rate: {
        rated: 5.0,
        rateCount: 30,
      },
      location: "USA",
      price: "125",
      status: "ONLINE",
    },
    {
      title: "Group Mountain Biking",
      image: "./bike.jpg",
      rate: {
        rated: 4.8,
        rateCount: 2,
      },
      location: "USA",
      price: "50",
      status: null,
    },
    {
      title: "Cooking with Gordon",
      image: "./bike.jpg",
      rate: {
        rated: 4.3,
        rateCount: 12,
      },
      location: "UK",
      price: "250",
      status: "SOLD OUT",
    },
  ],
};

export default function Home() {
  return (
    <>
      <Banner />
      <Info title={data.infoTitle} text={data.infoText} />
      <Cards cards={data.cards} />
    </>
  );
}
