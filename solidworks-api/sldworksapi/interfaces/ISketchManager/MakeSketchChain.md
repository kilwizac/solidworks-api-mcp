---
type: method
interface: ISketchManager
member: MakeSketchChain
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchManager.MakeSketchChain

Creates a sketch path using the selected entities.

## Signature

```csharp
System.Boolean MakeSketchChain()
```

## Return Value

True if the a sketch path is created, false if not

## Remarks

This method is not valid:
- unless a sketch is in edit mode.
- for 3D sketches.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Sketch Path (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sketch_Path_Example_VB.htm)
- [Create Sketch Path (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sketch_Path_Example_VBNET.htm)
- [Create Sketch Path (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sketch_Path_Example_CSharp.htm)
