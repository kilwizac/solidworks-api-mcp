---
type: method
interface: IDrawingDoc
member: InsertLinearNotePattern
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.InsertLinearNotePattern

Inserts a linear note pattern using the selected note.

## Signature

```csharp
System.Boolean InsertLinearNotePattern(System.Int32 NumX, System.Int32 NumY, System.Double SpacingX, System.Double SpacingY, System.Double AngleX, System.Double AngleY, System.String DeleteInstances)
```

## Parameters

- `NumX` (System.Int32): Total number of instances along the x axis, including the seed
- `NumY` (System.Int32): Total number of instances along the y axis, including the seed
- `SpacingX` (System.Double): Spacing between pattern instances along the x axis
- `SpacingY` (System.Double): Spacing between pattern instances along the y axis
- `AngleX` (System.Double): Angle for direction 1 relative to the x axis
- `AngleY` (System.Double): Angle for direction 2 relative to the y axis
- `DeleteInstances` (System.String): Number of instances to delete, passed as a string in the format "(a) (b) (c) "

## Return Value

True if the linear note pattern is created, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Insert Linear and Circular Note Patterns (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Linear_and_Circular_Note_Patterns_Example_CSharp.htm)
- [Insert Linear and Circular Note Patterns (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Linear_and_Circular_Note_Patterns_Example_VBNET.htm)
- [Insert Linear and Circular Note Patterns (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Linear_and_Circular_Note_Patterns_Example_VB.htm)

## See Also

- `IDrawingDoc.InsertCircularNotePattern`
