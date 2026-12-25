---
type: method
interface: ITitleBlock
member: IGetNotes
returns: Note
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [drawings]
---

# ITitleBlock.IGetNotes

Gets the notes in this title block.

## Signature

```csharp
Note IGetNotes(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of notes in this title block

## Return Value

- in-process, unmanaged C++: Pointer to an array of notes in this title block

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ITitleBlock::GetNoteCount before calling this method to get Count.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0ITitleBlock::GetNotes Method
