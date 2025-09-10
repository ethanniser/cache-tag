const SERVER_SECRET = "sk_jfkdsfjsl";

const getSecret = () => SERVER_SECRET;

function doThing(secret: string) {
  "use cache";
  return void 0;
}

export default async function Page() {
  const key = getSecret();
  doThing(key);
  return <div>hi</div>;
}
