export default function foodcard({util}){
    return(
        <>
        <a href={util?.action.link}>
        <img className="h-50 w-40 object-cover rounded-md items-center"src={"https://media-assets.swiggy.com/swiggy/image/upload/"+util?.imageId}></img>
        </a></>
    )
}