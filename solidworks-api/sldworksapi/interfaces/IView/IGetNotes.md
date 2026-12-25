---
type: method
interface: IView
member: IGetNotes
returns: Note
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [drawings, ui]
---

# IView.IGetNotes

Gets the notes in this drawing view.

## Signature

```csharp
Note IGetNotes(System.Int32 NumberOfNotes)
```

## Parameters

- `NumberOfNotes` (System.Int32): Number of notes in this drawing view

## Return Value

- in-process, unmanaged C++: Pointer to an array of notes
- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Use this method to obtain the array of notes all at once instead of calling IView::GetFirstNote and then repeatedly calling INote::GetNext to obtain the remaining notes on this drawing view.

Call IView::GetNoteCount before calling this method to get NumberOfNotes.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IView.GetNotes`
