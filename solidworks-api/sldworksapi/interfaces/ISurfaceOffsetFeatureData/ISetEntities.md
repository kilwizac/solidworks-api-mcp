---
type: method
interface: ISurfaceOffsetFeatureData
member: ISetEntities
returns: void
docset: sldworksapi
deprecated: false
since_version: 2012 SP4
categories: [features]
---

# ISurfaceOffsetFeatureData.ISetEntities

Sets the offset surfaces or faces for this surface offset feature.

## Signature

```csharp
void ISetEntities(System.Int32 Count, ref System.Object EntityArray)
```

## Parameters

- `Count` (System.Int32): Number of offset surfaces or faces
- `EntityArray` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of offset surface or face feature entities of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2012 SP04, Revision Number 20.4

## See Also

- `ISurfaceOffsetFeatureData.Entities`
- `ISurfaceOffsetFeatureData.IGetEntities`
- `ISurfaceOffsetFeatureData.GetEntitiesCount`
