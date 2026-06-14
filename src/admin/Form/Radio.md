```js
<Radio
    input={{ onChange: (value) => console.log(value), value: 'fr' }}
    options={[
        {
            value: 'fr',
            label: 'Français',
        },
        {
            value: 'en',
            label: 'Anglais',
        },
        {
            value: 'nl',
            label: 'Néerlandais',
        },
    ]}
    name="Radio"
/>
<Input input={{ name: 'input', value: '' }} label="Test" />
```