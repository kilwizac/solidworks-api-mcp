---
type: method
interface: ISketchBlockDefinition
member: GetNoteCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockDefinition.GetNoteCount

Gets the number of notes in this block definition.

## Signature

```csharp
System.Int32 GetNoteCount()
```

## Return Value

Number of notes

## Remarks

Call this method before calling ISketchBlockDefinition::IGetNotes to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockDefinition.GetNotes`
