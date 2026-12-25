---
type: method
interface: IMacroFeatureData
member: ISetParents
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IMacroFeatureData.ISetParents

Sets the parent features for this macro feature.

## Signature

```csharp
void ISetParents(System.Int32 ParentCount, ref Feature PFeatures)
```

## Parameters

- `ParentCount` (System.Int32): Number of parent features for this macro feature
- `PFeatures` (Feature):

  - in-process, unmanaged C++: Pointer to an array of parent features

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Parent features set by this method are not persistent when the macro feature is regenerated. Reset the parent features in the SwComFeature::Regenerate handler.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IMacroFeatureData.GetParentsCount`
- `IMacroFeatureData.IGetParents`
- `IMacroFeatureData.Parents`
