export default function Card({title,image,location,price,rate,status}) {
    
  return (
    <div className="w-[175px] h-full shrink-0 relative">
      <div className="w-full h-[235px] rounded-[9px]">
        <img src={image} alt="" className="w-full h-full rounded-[9px] object-cover" />
        {status && (<button className="absolute top-[6px] left-[6px] w-[68px] h-[20px] bg-white rounded-[2px] border-none text-main-color font-normal text-xs">{status}</button>)}
      </div>
      <div className="mt-[9px] w-full h-[58px] flex flex-col justify-between">
        <div className="flex align-center gap-[3px] mt-[2px]">
          <img src="./star.svg" alt="" />
          <span className="font-semibold text-xs text-main-black">{rate.rated.toFixed(1)}</span>
          <span className="font-light text-xs text-main-gray">({rate.rateCount})</span>
          <span className="font-light text-xs text-main-gray">.</span>
          <span className="font-light text-xs text-main-gray">{location}</span>
        </div>
        <span className="font-light text-xs text-main-black mt-[2px]"> {title} </span>
        <div className="flex align-center gap-[3px] mt-[2px]">
          <span className="font-semibold text-xs text-main-black">From ${price}</span>
          <span className="font-light text-xs text-main-gray">/</span>
          <span className="font-light text-xs text-main-gray">person</span>
        </div>
      </div>
    </div>
  );
}
