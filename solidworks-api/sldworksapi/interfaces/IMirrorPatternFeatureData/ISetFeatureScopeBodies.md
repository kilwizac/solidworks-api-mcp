---
type: method
interface: IMirrorPatternFeatureData
member: ISetFeatureScopeBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
---

# IMirrorPatternFeatureData.ISetFeatureScopeBodies

Sets the solid bodies that the mirror pattern feature affects in a multibody part.

## Signature

```csharp
void ISetFeatureScopeBodies(System.Int32 Count, ref Body2 BodyArr)
```

## Parameters

- `Count` (System.Int32): Number of solid bodies to affect
- `BodyArr` (Body2):

  - in-process, unmanaged C++: Pointer to an array of solid bodies of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2008 FCS, Revision NUmber 16.0

## See Also

- `IMirrorPatternFeatureData.IGetFeatureScopeBodies`
- `IMirrorPatternFeatureData.FeatureScopeBodies`
