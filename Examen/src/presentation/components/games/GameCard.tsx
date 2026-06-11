interface Props {
  title : string;
  genre : string;
  price : number;
  available : boolean;
  icon? : React.ReactNode
}

export const GameCard = ({title, genre, price, available, icon}: Props) => {
    return (
        <div>
            <div className="bg-white rounded-lg shadow-md p-4">
                <h2 className="font-bold">{title}</h2>
                {icon && <span className="mr-2">{icon}</span>}
                <p className="text-sm text-gray-500">{genre}</p>
                <p>${price}</p>
                <p className={`${available ? `text-green-500` : `text-red-600`}`}>{available ? `Disponible` : `Agotado`}</p>

            </div>
        </div>
    )
}