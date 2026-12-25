---
type: method
interface: ISplitBodyFeatureData
member: SetSplitBodies
returns: void
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [features, geometry]
---

# ISplitBodyFeatureData.SetSplitBodies

Obsolete. Superseded by ISplitBodyFeatureData::SetSplitBodies2.

## Signature

```csharp
void SetSplitBodies(System.Object PathVar, System.Object FlagVar)
```

## Parameters

- `PathVar` (System.Object): Array of full paths and file names of the split bodies
- `FlagVar` (System.Object): Array of Booleans indicating whether to include a body in this split-body feature

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitBodyFeatureData.ISetSplitBodies`
- `ISplitBodyFeatureData.GetSplitBodies`
- `ISplitBodyFeatureData.GetSplitBodiesCount`
- `ISplitBodyFeatureData.IGetSplitBodies`
