---
type: method
interface: IDrawingDoc
member: InsertCircularNotePattern
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.InsertCircularNotePattern

Inserts a circular note pattern using the selected note.

## Signature

```csharp
System.Boolean InsertCircularNotePattern(System.Double ArcRadius, System.Double ArcAngle, System.Int32 PatternNum, System.Double PatternSpacing, System.Boolean PatternRotate, System.String DeleteInstances)
```

## Parameters

- `ArcRadius` (System.Double): Radius for the circular note pattern
- `ArcAngle` (System.Double): Angle relative to the notes being patterned
- `PatternNum` (System.Int32): Total number of pattern instances, including the seed geometry
- `PatternSpacing` (System.Double): Spacing between pattern instances in radians
- `PatternRotate` (System.Boolean): True to rotate the pattern, false to not
- `DeleteInstances` (System.String): Number of instances to delete, passed as a string formatted as "(a) (b) (c) "

## Return Value

True if the circular note pattern is created, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Insert Linear and Circular Note Patterns (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Linear_and_Circular_Note_Patterns_Example_CSharp.htm)
- [Insert Linear and Circular Note Patterns (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Linear_and_Circular_Note_Patterns_Example_VBNET.htm)
- [Insert Linear and Circular Note Patterns (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Linear_and_Circular_Note_Patterns_Example_VB.htm)

## See Also

- `IDrawingDoc.InsertLinearNotePattern`
