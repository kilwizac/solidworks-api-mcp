---
type: method
interface: ISketchBlockDefinition
member: IGetNotes
returns: Note
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockDefinition.IGetNotes

Gets the notes in this block definition.

## Signature

```csharp
Note IGetNotes(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of notes

## Return Value

- in-process, unmanaged C++: Pointer to an array of notes

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISketchBlockDefinition::GetNoteCount before calling this method to get the value for Count.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockDefinition.GetNotes`
