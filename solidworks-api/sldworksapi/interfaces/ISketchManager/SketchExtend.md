---
type: method
interface: ISketchManager
member: SketchExtend
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchManager.SketchExtend

Adds to the length of the selected sketch entity (i.e., line, centerline, or arc) to meet the nearest sketch entity.

## Signature

```csharp
System.Boolean SketchExtend(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): Specify 0.0
- `Y` (System.Double): Specify 0.0
- `Z` (System.Double): Specify 0.0

## Return Value

True if the sketch entity is extended to meet the nearest sketch entity, false if not

## Remarks

Call this method multiple times to extend the selected line to meet successive sketch entities.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Extend Sketch Entity (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Extend_Sketch_Entity_Example_VB.htm)
- [Extend Sketch Entity (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Extend_Sketch_Entity_Example_VBNET.htm)
- [Extend Sketch Entity (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Extend_Sketch_Entity_Example_CSharp.htm)

## See Also

- `ISketchManager.SketchTrim`
