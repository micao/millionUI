Type 403

```js
<div style={{ height: '450px', position: 'relative' }}>
    <Error type={403} message="Non autorisé" />
</div>
```

Type 404

```js
<div style={{ height: '450px', position: 'relative' }}>
    <Error type={404} message="Introuvable" />
</div>
```

Type 500

```js
<div style={{ height: '450px', position: 'relative' }}>
    <Error type={500} message="Erreur système" />
</div>
```

With children components

```js
<div style={{ height: '450px', position: 'relative' }}>
    <Error type={500} message="Erreur système">
        <div style={{ marginTop: '1.5rem' }}>
            <Button title="Click" />
        </div>
    </Error>
</div>
```