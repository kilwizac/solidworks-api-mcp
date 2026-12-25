---
type: method
interface: IToolingSplitFeatureData
member: IGetCavitySurfaces
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IToolingSplitFeatureData.IGetCavitySurfaces

Gets the cavity surface bodies in this tooling split feature.

## Signature

```csharp
Body2 IGetCavitySurfaces(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of cavity surface bodies

## Return Value

- in-process, unmanaged C++: Pointer to an array of cavity surface bodies

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IToolingSplitFeatureData::GetCavitySurfacesCount before calling this method to get Count.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IToolingSplitFeatureData.ISetCavitySurfaces`
- `IToolingSplitFeatureData.CavitySurfaces`
