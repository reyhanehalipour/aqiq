interface Props {
  search: string;
  setSearch: (value: string) => void;
}
export default function SearchBar({ search, setSearch }: Props) {
  return (
    <input
      type="text"
      placeholder="Search by name..."
      value={search}
      className="border px-2 py-1 rounded w-60"
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
