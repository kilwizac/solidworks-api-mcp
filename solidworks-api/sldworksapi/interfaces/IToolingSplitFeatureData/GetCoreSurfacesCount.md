---
type: method
interface: IToolingSplitFeatureData
member: GetCoreSurfacesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IToolingSplitFeatureData.GetCoreSurfacesCount

Gets the number of core surface bodies in this tooling split feature.

## Signature

```csharp
System.Int32 GetCoreSurfacesCount()
```

## Return Value

Number of core surface bodies

## Remarks

Call this method before calling IToolingSplitFeatureData::IGetCoreSurfaces to get the size of the array for that method.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IToolingSplitFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IToolingSplitFeatureData.html)

## See Also

- `IToolingSplitFeatureData.ISetCoreSurfaces`
- `IToolingSplitFeatureData.CoreSurfaces`
