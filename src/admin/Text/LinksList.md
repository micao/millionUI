```js
<LinksList
    links={{
            title: "Nom de la liste",
            links: [
                {
                    name: "Titre n°1",
                    action: () => alert('Titre 1'),
                    active: true,
                },
                {
                    name: "Titre n°2",
                    action: () => alert('Titre 2'),
                    active: false,
                },
                {
                    name: "Titre n°3",
                    action: () => alert('Titre 3'),
                    active: false,
                }
            ],
    }}
/>
```