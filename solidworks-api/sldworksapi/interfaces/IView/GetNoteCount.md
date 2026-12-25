---
type: method
interface: IView
member: GetNoteCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [drawings, ui]
---

# IView.GetNoteCount

Gets the number notes in this drawing view.

## Signature

```csharp
System.Int32 GetNoteCount()
```

## Return Value

Number of notes in this drawing view

## Remarks

Call this method before calling IView::IGetNotes to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Views and Notes (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Views_and_Notes_Example_VB.htm)

## See Also

- `IView.GetNotes`
- `INote`
