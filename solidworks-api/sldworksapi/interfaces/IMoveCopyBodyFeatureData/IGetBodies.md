---
type: method
interface: IMoveCopyBodyFeatureData
member: IGetBodies
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IMoveCopyBodyFeatureData.IGetBodies

Gets the bodies to move or rotate and copy.

## Signature

```csharp
Body2 IGetBodies(System.Int32 NCount)
```

## Parameters

- `NCount` (System.Int32): Number of bodies to move or rotate and copy

## Return Value

- in-process, unmanaged C++: Pointer to an array of bodies of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IMoveCopyBodyFeatureData::GetBodiesCount before calling this method.

Use:
- IMoveCopyBodyFeatureData::Copy to get whether to copy the bodies
- IMoveCopyBodyFeatureData::TransformType to get whether to move or rotate the bodies

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IMoveCopyBodyFeatureData.ISetBodies`
- `IMoveCopyBodyFeatureData.Bodies`
