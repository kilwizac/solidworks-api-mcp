---
type: method
interface: ILoftedBendsFeatureData
member: GetProfileCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ILoftedBendsFeatureData.GetProfileCount

Gets the number of profiles in this lofted bends feature.

## Signature

```csharp
System.Int32 GetProfileCount()
```

## Return Value

Number of profiles

## Remarks

Call this method before calling ILoftedBendsFeatureData::IGetProfiles to determine the size of the array for that method.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [ILoftedBendsFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ILoftedBendsFeatureData.html)

## See Also

- `ILoftedBendsFeatureData.ISetProfiles`
- `ILoftedBendsFeatureData.Profiles`
