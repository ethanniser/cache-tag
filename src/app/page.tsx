import { unstable_cacheTag as cacheTag } from "next/cache";

const SERVER_SECRET = "sk_jfkdsfjsl";

const getSecret = () => SERVER_SECRET;

async function doThing(secret: string) {
  "use cache";
  cacheTag(secret);
  return "result";
}

export default async function Page() {
  const key = getSecret();
  const result = await doThing(key);
  return <div>{result}</div>;
}
