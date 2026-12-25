---
type: method
interface: IView
member: GetNotes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [drawings, ui]
---

# IView.GetNotes

Gets the notes in this drawing view.

## Signature

```csharp
System.Object GetNotes()
```

## Return Value

Array of notes

## Remarks

Use this method to obtain the array of notes all at once instead of calling IView::GetFirstNote and then repeatedly calling INote::GetNext to obtain the remaining notes on this drawing view.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Views and Notes (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Views_and_Notes_Example_VB.htm)
- [Get Notes from New or Existing Title Block (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VB.htm)
- [Get Notes from New or Existing Title Block (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VBNET.htm)
- [Get Notes from New or Existing Title Block (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_CSharp.htm)

## See Also

- `IView.GetNoteCount`
- `IView.IGetNotes`
