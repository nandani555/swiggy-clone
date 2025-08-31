export default function Grocerycard({ util }) {
  return (
    <div className="flex-none">
      <a href={util?.action?.link}>
        <img
          className="w-40 h-50 object-cover"
          src={`https://media-assets.swiggy.com/swiggy/image/upload/${util?.imageId}`}
          alt={util?.action?.text || "grocery"}
        />
      </a>
      <h2 className="text-center font-bold">{util?.action?.text}</h2>
    </div>
  )
}
