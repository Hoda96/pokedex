import { useState } from "react"
import { useDebouncedCallback } from 'use-debounce';

function SearchBar({ onSearch }: { onSearch: (query: string) => void }) {
    const [query, setQuery] = useState('')

    const debounced = useDebouncedCallback(
        (query) => {
            setQuery(query)
            onSearch(query)
        },
        1000
    )

    return (
        <div className="flex justify-center pt-2">
            <input
                type="text"
                placeholder="Search..."
                defaultValue={query}
                onChange={e => { const v = e.target.value; debounced(v) }}
                className="bg-white rounded-3xl shadow border p-2 mb-4 w-[550px] mx-auto "
            />

        </div>
    )
}

export default SearchBar