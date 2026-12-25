---
type: property
interface: IMirrorPatternFeatureData
member: FeatureScope
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
readonly: false
---

# IMirrorPatternFeatureData.FeatureScope

Gets or sets whether to use scope for the mirror pattern feature in a multibody part.

## Signature

```csharp
System.Int32 FeatureScope {get; set;}
```

## Return Value

Feature scope option as defined in swFeatureScope_e

## Remarks

This property is valid only if IMirrorPatternFeatureData::GeometryPattern is true.

If this property is set to either swFeatureScope_SelectedBodiesWithAutoSelect or swFeatureScope_SelectedBodiesWithOutAutoSelect, you can use IMirrorPatternFeatureData::FeatureScopeBodies to specify affected bodies.

For more information, see the Mirror Feature PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IMirrorPatternFeatureData.GetFeatureScopeBodiesCount`
- `IMirrorPatternFeatureData.IGetFeatureScopeBodies`
- `IMirrorPatternFeatureData.ISetFeatureScopeBodies`
- `IMirrorPatternFeatureData.FeatureScopeBodies`
