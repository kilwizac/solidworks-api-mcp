---
type: property
interface: IMoveCopyBodyFeatureData
member: Bodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
readonly: false
---

# IMoveCopyBodyFeatureData.Bodies

Gets or sets the bodies to move or rotate and copy.

## Signature

```csharp
System.Object Bodies {get; set;}
```

## Return Value

Array of bodies to move or rotate and copy

## Remarks

Use:
- IMoveCopyBodyFeatureData::Copy to get whether to copy the bodies
- IMoveCopyBodyFeatureData::TransformType to get whether to move or rotate the bodies

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Set Bodies for Move/Copy (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Bodies_for_Move_Copy_Example_CSharp.htm)
- [Set Bodies for Move/Copy (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Bodies_for_Move_Copy_Example_VBNET.htm)
- [Set Bodies for Move/Copy (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Bodies_for_Move_Copy_Example_VB.htm)

## See Also

- `IMoveCopyBodyFeatureData.GetBodiesCount`
- `IMoveCopyBodyFeatureData.IGetBodies`
- `IMoveCopyBodyFeatureData.ISetBodies`
