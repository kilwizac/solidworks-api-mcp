---
type: method
interface: ISurfaceRadiateFeatureData
member: IGetRadiatedEntities
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features]
---

# ISurfaceRadiateFeatureData.IGetRadiatedEntities

Gets the radiated entities for this surface radiate feature.

## Signature

```csharp
System.Object IGetRadiatedEntities(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of radiated entities

## Return Value

- in-process, unmanaged C++: Pointer to an array of radiated entities of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISurfaceRadiateFeatureData::GetRadiatedEntitiesCount before calling this method to get the value of Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2
