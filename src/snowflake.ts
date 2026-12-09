import snowflake from 'snowflake-sdk';

const ACCOUNT = process.env.SNOWFLAKE_ACCOUNT ?? 'NA12088-VIVINT';
const ROLE = process.env.SNOWFLAKE_ROLE ?? 'ZANE_JENSEN_AI';
const MODEL = process.env.CORTEX_MODEL ?? 'claude-sonnet-4-5';
const HOST = `${ACCOUNT.toLowerCase().replaceAll('_', '-')}.snowflakecomputing.com`;

let connection: snowflake.Connection | null = null;
let connecting: Promise<snowflake.Connection> | null = null;

function connect(): Promise<snowflake.Connection> {
  if (connection?.isUp()) return Promise.resolve(connection);
  connecting ??= new Promise((resolve, reject) => {
    const conn = snowflake.createConnection({
      account: ACCOUNT,
      authenticator: 'EXTERNALBROWSER',
      role: ROLE,
    });
    conn.connectAsync((err, c) => {
      connecting = null;
      if (err) return reject(err);
      connection = c;
      resolve(c);
    });
  });
  return connecting;
}

export async function promptCortex(prompt: string): Promise<string> {
  const conn = await connect();
  const token = JSON.parse(conn.serialize()).services?.sf?.tokenInfo?.sessionToken as string | undefined;
  if (!token) throw new Error('No Snowflake session token available');

  const res = await fetch(`https://${HOST}/api/v2/cortex/inference:complete`, {
    method: 'POST',
    headers: {
      Authorization: `Snowflake Token="${token}"`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      stream: false,
    }),
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`Cortex REST ${res.status}: ${body}`);
  const json = JSON.parse(body);
  return json.choices?.[0]?.message?.content ?? body;
}
