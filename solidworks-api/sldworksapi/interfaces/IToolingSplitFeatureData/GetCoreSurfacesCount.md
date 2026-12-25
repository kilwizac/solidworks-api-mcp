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

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

See the IToolingSplitFeatureData examples.

## See Also

- `IToolingSplitFeatureData.ISetCoreSurfaces`
- `IToolingSplitFeatureData.CoreSurfaces`
