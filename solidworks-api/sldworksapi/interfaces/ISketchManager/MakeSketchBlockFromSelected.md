---
type: method
interface: ISketchManager
member: MakeSketchBlockFromSelected
returns: SketchBlockDefinition
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [selections, sketches]
---

# ISketchManager.MakeSketchBlockFromSelected

Creates a block definition at the specified location from the selected entities.

## Signature

```csharp
SketchBlockDefinition MakeSketchBlockFromSelected(MathPoint InsertionPoint)
```

## Parameters

- `InsertionPoint` (MathPoint): Insertion point, which is a 2D point with z = 0.0, for the block definition

## Return Value

Block definition

## Remarks

See Block Definitions and Block Instances for details.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Block Definition and Insert Block Instance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_VB.htm)
- [Create Block Definition and Insert Block Instance (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_CSharp.htm)
- [Create Block Definition and Insert Block Instance (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_VBNET.htm)

## See Also

- `ISketchManager.MakeSketchBlockFromFile`
- `ISketchManager.MakeSketchBlockFromSketch`
