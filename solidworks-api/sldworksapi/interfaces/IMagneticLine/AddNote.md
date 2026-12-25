---
type: method
interface: IMagneticLine
member: AddNote
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
---

# IMagneticLine.AddNote

Attaches to this magnetic line the specified note at the specified position.

## Signature

```csharp
System.Boolean AddNote(Note Note, System.Double Position)
```

## Parameters

- `Note` (Note): INote to attach to this magnetic line
- `Position` (System.Double): 0.0 <= Attachment position on magnetic line <= 1.0; valid only if IMagneticLine::EqualSpacing is false

## Return Value

True if successful, false if not (see Remarks)

## Remarks

All notes attached to a magnetic line must be from the same view.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert Magnetic Line (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_CSharp.htm)
- [Insert Magnetic Line (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_VBNET.htm)
- [Insert Magnetic Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_VB.htm)

## See Also

- `IMagneticLine.RemoveNote`
- `IMagneticLine.GetNotes`
- `IMagneticLine.IGetNotes`
