import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

function PhotoCard({ photo, isFav, toggleFav }) {
    return (
        <div className="border rounded-lg overflow-hidden shadow-sm">

            <img
                src={photo.download_url}
                alt={photo.author}
                className="w-full h-48 object-cover"
            />

            <div className="p-3 flex justify-between items-center">

                <p className="text-sm font-medium">
                    {photo.author}
                </p>

                <button onClick={() => toggleFav(photo.id)}>

                    {isFav ? (
                        <FontAwesomeIcon
                            icon={faHeart}
                            style={{ color: "rgb(253, 3, 3)" }}
                        />
                    ) : (
                        <FontAwesomeIcon icon={faHeart} style={{color: "rgb(0, 0, 0)",}} />
                    )}

                </button>

            </div>

        </div>
    );
}

export default PhotoCard;