---
type: method
interface: IMagneticLine
member: IGetNotes
returns: Note
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
---

# IMagneticLine.IGetNotes

Gets the notes attached to this magnetic line.

## Signature

```csharp
Note IGetNotes(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of notes returned by this method (see Remarks)

## Return Value

- In-process, unmanaged C++: Pointer to an array of INotes
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call IMagneticLine::GetNotesCount to get the value of Count.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IMagneticLine.GetNotes`
- `IMagneticLine.AddNote`
- `IMagneticLine.RemoveNote`
