export async function GET() {
  const res = await fetch(
    "https://script.google.com/macros/s/AKfycbxyRjnv2vttdv-JQOhmqyMykJzFE48WJvxdclr6BmKwlvQ9ZSGywGkN-WEdfiCwpkqa-g/exec",
  );

  const data = await res.json();
  return new Response(JSON.stringify(data), {
    headers: {
      "Content-Type": "application/json",
    },
  });
}
