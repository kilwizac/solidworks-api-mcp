---
type: method
interface: IMoveCopyBodyFeatureData
member: ISetBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IMoveCopyBodyFeatureData.ISetBodies

Sets the bodies to move or rotate and copy.

## Signature

```csharp
void ISetBodies(System.Int32 NCount, ref Body2 PBodies)
```

## Parameters

- `NCount` (System.Int32): Number of bodies to move or rotate and copy
- `PBodies` (Body2):

  - in-process, unmanaged C++: Pointer to an array of bodies of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Use:
- IMoveCopyBodyFeatureData::Copy to get whether to copy the bodies
- IMoveCopyBodyFeatureData::TransformType to get whether to move or rotate the bodies

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IMoveCopyBodyFeatureData.GetBodiesCount`
- `IMoveCopyBodyFeatureData.IGetBodies`
- `IMoveCopyBodyFeatureData.Bodies`
