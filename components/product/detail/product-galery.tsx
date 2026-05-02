export default function ProductGalery({
  imageUrl,
  name,
}: {
  imageUrl: string;
  name: string;
}) {
  return (
    <>
      <div className="w-full  lg:w-1/2 h-96  rounded-2xl overflow-hidden mb-4">
        <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
      </div>
    </>
  );
}
