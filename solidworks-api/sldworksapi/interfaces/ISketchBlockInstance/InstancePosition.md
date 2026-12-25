---
type: property
interface: ISketchBlockInstance
member: InstancePosition
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISketchBlockInstance.InstancePosition

Gets or sets the position for this block instance.

## Signature

```csharp
MathPoint InstancePosition {get; set;}
```

## Return Value

Position of this block instance

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get and Set Blocks Data in Any Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Blocks_Data_in_Any_Document_Example_VB.htm)

## See Also

- `ISketchBlockDefinition.InsertionPoint`
- `ISketchBlockInstance.Angle`
- `ISketchBlockInstance.LockAngle`
