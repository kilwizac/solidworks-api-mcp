---
type: method
interface: ITitleBlock
member: GetNoteCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [drawings]
---

# ITitleBlock.GetNoteCount

Gets the number of notes in this title block.

## Signature

```csharp
System.Int32 GetNoteCount()
```

## Return Value

Number of notes in this title block

## Remarks

Call this method before calling ITitleBlock::IGetNotes to get the size of the array for that method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ITitleBlock.GetNotes`
