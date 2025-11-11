import { useState, useEffect } from "react";

interface Props {
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
}

export default function Filters({ priceRange, setPriceRange }: Props) {
  const [min, setMin] = useState<string>(priceRange[0].toString());
  const [max, setMax] = useState<string>(priceRange[1].toString());

  useEffect(() => {
    setMin(priceRange[0].toString());
    setMax(priceRange[1].toString());
  }, [priceRange]);

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMin(e.target.value);
    const num = Number(e.target.value);
    if (!isNaN(num)) {
      setPriceRange([num, priceRange[1]]);
    }
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMax(e.target.value);
    const num = Number(e.target.value);
    if (!isNaN(num)) {
      setPriceRange([priceRange[0], num]);
    }
  };

  return (
    <div className="flex gap-2 items-center">
      <label>
        Min:
        <input
          type="number"
          className="border px-2 py-1 ml-1 w-20"
          value={min}
          onChange={handleMinChange}
        />
      </label>
      <label>
        Max:
        <input
          type="number"
          className="border px-2 py-1 ml-1 w-20"
          value={max}
          onChange={handleMaxChange}
        />
      </label>
    </div>
  );
}
