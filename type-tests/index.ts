import omitDeep = require("..");

const input = { id: 1, rows: [{ id: 2, name: "Ada", date: new Date() }] };
const result = omitDeep(input, "id");
result.rows[0].name.toUpperCase();
result.rows[0].date.getTime();
// @ts-expect-error removed at the root
result.id;
// @ts-expect-error removed inside arrays
result.rows[0].id;

const rows = omitDeep(input.rows, ["id", "name"]);
rows[0].date.getTime();
// @ts-expect-error removed by key list
rows[0].name;
const tuple = omitDeep([input, null] as const, "rows", "id");
const empty: null = tuple[1];
// @ts-expect-error removed by variadic keys
tuple[0].rows;

declare const key: string;
omitDeep(input, key).rows?.[0].name?.toUpperCase();
