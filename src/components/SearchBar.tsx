type Props={city:string;setCity:(v:string)=>void;onSearch:()=>void}
export default function SearchBar({city,setCity,onSearch}:Props){
return <div className="flex gap-3">
<input value={city} onChange={e=>setCity(e.target.value)} placeholder="Enter city"
className="flex-1 rounded-xl px-4 py-3 bg-white/10 border border-white/20 outline-none"/>
<button onClick={onSearch} className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 font-semibold">Search</button>
</div>}
