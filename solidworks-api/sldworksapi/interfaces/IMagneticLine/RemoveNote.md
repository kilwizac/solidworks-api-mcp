---
type: method
interface: IMagneticLine
member: RemoveNote
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
---

# IMagneticLine.RemoveNote

Detaches the specified note from this magnetic line and moves it to the specified location.

## Signature

```csharp
System.Boolean RemoveNote(Note Note, MathPoint Location)
```

## Parameters

- `Note` (Note): INote to detach from this magnetic line
- `Location` (MathPoint): IMathPoint where to move the note specified by Note

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert Magnetic Line (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_CSharp.htm)
- [Insert Magnetic Line (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_VBNET.htm)
- [Insert Magnetic Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_VB.htm)

## See Also

- `IMagneticLine.AddNote`
- `IMagneticLine.GetNotes`
- `IMagneticLine.IGetNotes`
