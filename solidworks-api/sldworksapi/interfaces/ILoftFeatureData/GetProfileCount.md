---
type: method
interface: ILoftFeatureData
member: GetProfileCount
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ILoftFeatureData.GetProfileCount

Gets the number of profiles associated with this loft feature.

## Signature

```csharp
System.Int16 GetProfileCount()
```

## Return Value

Number of profiles

## Remarks

Call this method before calling ILoftFeatureData::IGetProfiles to determine the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoftFeatureData.ISetProfiles`
- `ILoftFeatureData.Profiles`
