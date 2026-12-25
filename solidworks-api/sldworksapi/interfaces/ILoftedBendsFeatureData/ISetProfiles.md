---
type: method
interface: ILoftedBendsFeatureData
member: ISetProfiles
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ILoftedBendsFeatureData.ISetProfiles

Sets the profiles for this lofted bends feature.

## Signature

```csharp
void ISetProfiles(System.Int32 Count, ref System.Object PDisp)
```

## Parameters

- `Count` (System.Int32): Number of profiles
- `PDisp` (System.Object):

  in-process, unmanaged C++: Pointer to an array of profiles of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ILoftedBendsFeatureData.GetProfileCount`
- `ILoftedBendsFeatureData.IGetProfiles`
- `ILoftedBendsFeatureData.Profiles`
