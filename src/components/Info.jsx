export default function Info(props) {
  return (
    <div className="w-full px-[30px] mb-[50px] ">
      <h1 className="font-semibold mb-[10px] text-4xl">{props.title}</h1>
      <p className="font-light text-base w-[320px] text-main-black">{props.text}</p>
    </div>
  );
}
