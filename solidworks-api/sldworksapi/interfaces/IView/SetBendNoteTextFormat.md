---
type: method
interface: IView
member: SetBendNoteTextFormat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [drawings, ui]
---

# IView.SetBendNoteTextFormat

Sets the text format of all bend notes in this drawing view of a sheet metal part.

## Signature

```csharp
System.Boolean SetBendNoteTextFormat(System.String Format)
```

## Parameters

- `Format` (System.String): Format in which to display all bend notes in this drawing view of a sheet metal part (see Remarks)

## Return Value

True if format is successfully set, false if not

## Remarks

Before calling this method, call IView::GetBendNoteAttributeString to specify Format.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `IView.GetBendNoteTextFormat`
- `IView.ShowSheetMetalBendNotes`
