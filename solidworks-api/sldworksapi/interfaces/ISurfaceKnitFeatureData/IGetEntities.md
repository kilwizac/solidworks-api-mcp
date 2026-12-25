---
type: method
interface: ISurfaceKnitFeatureData
member: IGetEntities
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfaceKnitFeatureData.IGetEntities

Gets the knitted faces and surfaces for this Surface-Knit feature.

## Signature

```csharp
System.Object IGetEntities(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of knit entities

## Return Value

- in-process, unmanaged C++: Pointer to an array of knit entities (faces and surfaces) of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISurfaceKnitFeatureData::GetEntitiesCount before calling this method.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfaceKnitFeatureData.ISetEntities`
- `ISurfaceKnitFeatureData.Entities`
