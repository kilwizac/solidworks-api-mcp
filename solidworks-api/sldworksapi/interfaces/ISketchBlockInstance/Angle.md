---
type: property
interface: ISketchBlockInstance
member: Angle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISketchBlockInstance.Angle

Gets or sets the angle around the insertion point which to rotate this block instance.

## Signature

```csharp
System.Double Angle {get; set;}
```

## Return Value

Angle in radians

## Remarks

You must be editing the block's sketch to change the angle.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get and Set Blocks Data in Any Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Blocks_Data_in_Any_Document_Example_VB.htm)
- [Get Block Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Block_Information_Example_VB.htm)

## See Also

- `ISketchBlockInstance.LockAngle`
- `ISketchBlockInstance.InstancePosition`
- `ISketchBlockDefinition.InsertionPoint`
