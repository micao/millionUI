```js
<Body text="Body Text" marginRight="lg" />
<Body text="Body Text light" light marginRight="lg" />
```

With status

```js
<Body text="Body Text success" status="success" marginRight="lg" />
<Body text="Body Text warning" status="warning" marginRight="lg" />
<Body text="Body Text danger" status="danger" marginRight="lg" />
```

With icon

```js
<Body text="Body Text icon" icon="office" marginRight="lg" />
<Body text="Body Text icon" icon="dollar" marginRight="lg" />

```

Editable / Text Input

```js
<Body text="Editable Body" editable />

```

Editable / TextArea

```js
<Body text="Editable Body" input="textarea" editable />

```

Editable / Select

```js
<Body text="Editable Body" input="select" selectOptions={[{ value: 'be', label: 'Belgique'}, { value: 'fr', label: 'France'},  { value: 'en', label: 'Royaume-Uni'}]} editable />

```