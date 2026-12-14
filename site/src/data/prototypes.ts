export const prototypes = {
  trading: 'https://www.figma.com/proto/eS4Y8k6JFr5BntcVXh8uDy/Fintech-App?page-id=522%3A1622&node-id=937-276021&starting-point-node-id=937%3A276021&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=false',
  noma: 'https://www.figma.com/proto/4VwsrMIpgfKU8lNsGgwSU8/Noma?page-id=16%3A206&node-id=33-4&starting-point-node-id=33%3A4&device-frame=true&hide-ui=1&scaling=contain&content-scaling=responsive&show-proto-sidebar=false',
  taggo: 'https://www.figma.com/proto/rX7tPJ4gCV9VZ6k12W1fKv/TaGGo-App-V1?node-id=1-18&p=f&viewport=1255%2C233%2C1&t=xgLb5f7WikLDLgJ5-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A18&page-id=0%3A1',
};

export function embedUrl(url: string) {
  const embed = new URL(url);
  embed.hostname = 'embed.figma.com';
  embed.searchParams.set('embed-host', 'draj.me');
  return embed.href;
}
