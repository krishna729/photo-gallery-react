import { useState, useReducer, useMemo, useCallback } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import PhotoCard from "./PhotoCard";

/*
Reducer handles favourite photos.
Instead of multiple useState calls we manage
this logic in one reducer function.
*/
function favReducer(state, action) {
    switch (action.type) {
        case "TOGGLE_FAV":

            if (state.includes(action.payload)) {
                return state.filter((id) => id !== action.payload);
            } else {
                return [...state, action.payload];
            }

        default:
            return state;
    }
}

function Gallery() {

    const { photos, loading, error } = useFetchPhotos();

    const [search, setSearch] = useState("");

    /*
    We initialize favourites from localStorage
    so that favourites remain after page refresh
    */
    const [favs, dispatch] = useReducer(
        favReducer,
        JSON.parse(localStorage.getItem("favs")) || []
    );


    /*
    useCallback prevents the function from
    being recreated on every render.
    */
    const handleSearch = useCallback((e) => {
        setSearch(e.target.value);
    }, []);


    /*
    useMemo avoids recalculating the filter
    unless photos or search text changes.
    */
    const filteredPhotos = useMemo(() => {
        return photos.filter((p) =>
            p.author.toLowerCase().includes(search.toLowerCase())
        );
    }, [photos, search]);


    function toggleFav(id) {

        dispatch({ type: "TOGGLE_FAV", payload: id });

        /*
        We manually update localStorage so
        favourites stay saved after refresh
        */
        let updated;

        if (favs.includes(id)) {
            updated = favs.filter((f) => f !== id);
        } else {
            updated = [...favs, id];
        }

        localStorage.setItem("favs", JSON.stringify(updated));
    }


    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center mt-20">

                <div className="w-10 h-10 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>

                <p className="mt-3 text-gray-600">Loading photos...</p>

            </div>
        );
    }
    if (error) {
        return <p className="text-center mt-10">{error}</p>;
    }


    return (
        <div className="p-6">

            {/* Search input */}
            <input
                type="text"
                placeholder="Search by author"
                onChange={handleSearch}
                className="border p-2 w-full mb-6 rounded"
            />

            {/* Responsive grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                {filteredPhotos.length === 0 ? (

                    <p className="col-span-full text-center text-gray-500">
                        No photos found
                    </p>

                ) : (

                    filteredPhotos.map((photo) => (
                        <PhotoCard
                            key={photo.id}
                            photo={photo}
                            isFav={favs.includes(photo.id)}
                            toggleFav={toggleFav}
                        />
                    ))

                )}
            </div>

        </div>
    );
}

export default Gallery;