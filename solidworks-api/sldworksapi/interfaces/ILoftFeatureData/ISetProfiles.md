---
type: method
interface: ILoftFeatureData
member: ISetProfiles
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ILoftFeatureData.ISetProfiles

Sets the profiles for this loft feature.

## Signature

```csharp
void ISetProfiles(System.Int16 Count, ref System.Object PDisp)
```

## Parameters

- `Count` (System.Int16): Number of profiles
- `PDisp` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of profiles of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Each profile is an IFeature object that contains a sketch.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoftFeatureData.GetProfileCount`
- `ILoftFeatureData.IGetProfiles`
- `ILoftFeatureData.Profiles`
