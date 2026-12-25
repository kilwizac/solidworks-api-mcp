---
type: method
interface: ISurfaceKnitFeatureData
member: ISetEntities
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfaceKnitFeatureData.ISetEntities

Sets the faces and surfaces to knit.

## Signature

```csharp
void ISetEntities(System.Int32 Count, ref System.Object FaceArr)
```

## Parameters

- `Count` (System.Int32): Number of faces
- `FaceArr` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of knit entities (faces and surfaces) of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfaceKnitFeatureData.Entities`
- `ISurfaceKnitFeatureData.IGetEntities`
- `ISurfaceKnitFeatureData.GetEntitiesCount`
