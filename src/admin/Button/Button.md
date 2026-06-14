Sync Buttons

```js
<Button clickHandler={() => alert('click')} title="Button" />
<Button clickHandler={() => alert('click')} title="Button main" color="Main" />
<Button clickHandler={() => alert('click')} title="With icon" icon="delete" />
<Button clickHandler={() => alert('click')} title="Disabled" disabled />
<Button clickHandler={() => alert('click')} title="Button with timer" timer />
<Button clickHandler={() => alert('click')} title="Button with icon & timer" icon="delete" timer />
<Button clickHandler={() => alert('click')} title="Button with confirmation" confirmation confirmTrad="Is this button okay ?" />
```

Async button

When clicked, a loading animation is triggered and the clickHandler is invoked with a resolve method passed in. This resolve method allow the component which use the button to reset the loading animation.

```js
<Button clickHandler={(resolve) => { setTimeout(() => resolve(), 3000)}} title="Async Button" async />
<Button clickHandler={(resolve) => { setTimeout(() => resolve(), 3000)}} title="Async Button with confirmation" async confirmation />
<Button clickHandler={(resolve) => { setTimeout(() => { resolve(); alert('click'); }, 3000)}} title="Async Button with timer" async timer />
<Button clickHandler={(resolve) => { setTimeout(() => { resolve(); alert('click'); }, 3000)}} title="Async Button with timer" async timer icon="delete" />
```