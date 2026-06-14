```js
<PhoneInput
    countries={[{ label: "BE", value: "+32" }, { label: "FR", value: "+33" } ]}
    currentCountry="+32"
    onCountryChange={value => console.log(value)}
    countryLabel="Pays"
    input={
        {
            name: 'phone',
            value: '98098'
        }
    }
/>
```