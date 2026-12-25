---
type: method
interface: ILoftFeatureData
member: IGetProfiles
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ILoftFeatureData.IGetProfiles

Gets the profiles associated with this loft feature.

## Signature

```csharp
System.Object IGetProfiles(System.Int16 Count)
```

## Parameters

- `Count` (System.Int16): Number of profiles

## Return Value

- in-process, unmanaged C++: Pointer to an array of profiles of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ILoftFeatureData::GetProfileCount to get the size of Count.

Each profile returned is a IFeature object. A ISketch object can be extracted from this IFeature object by using IFeature::GetSpecificFeature2.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoftFeatureData.Profiles`
- `ILoftFeatureData.ISetProfiles`
