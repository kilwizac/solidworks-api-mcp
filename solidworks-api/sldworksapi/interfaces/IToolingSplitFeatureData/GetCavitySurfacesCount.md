---
type: method
interface: IToolingSplitFeatureData
member: GetCavitySurfacesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IToolingSplitFeatureData.GetCavitySurfacesCount

Gets the number of cavity surface bodies in this tooling split feature.

## Signature

```csharp
System.Int32 GetCavitySurfacesCount()
```

## Return Value

Number of cavity surface bodies

## Remarks

Call this method before calling IToolingSplitFeatureData::IGetCavitySurfaces to get the size of the array for that method.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IToolingSplitFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IToolingSplitFeatureData.html)

## See Also

- `IToolingSplitFeatureData.CavitySurfaces`
- `IToolingSplitFeatureData.ISetCavitySurfaces`
