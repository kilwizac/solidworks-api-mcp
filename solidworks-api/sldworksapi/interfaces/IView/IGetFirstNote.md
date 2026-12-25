---
type: method
interface: IView
member: IGetFirstNote
returns: Note
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
---

# IView.IGetFirstNote

Gets the first note in the view.

## Signature

```csharp
Note IGetFirstNote()
```

## Return Value

First note

## Remarks

The sheet must be visible. See ISheet::SheetFormatVisible.

## See Also

- `INote.GetNext`
- `INote.IGetNext`
- `IView.GetFirstNote`
