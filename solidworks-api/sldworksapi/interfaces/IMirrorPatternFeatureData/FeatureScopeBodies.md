---
type: property
interface: IMirrorPatternFeatureData
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
readonly: false
---

# IMirrorPatternFeatureData.FeatureScopeBodies

Gets or sets the solid bodies that the mirror pattern feature affects in a multibody part.

## Signature

```csharp
System.Object FeatureScopeBodies {get; set;}
```

## Return Value

Array of solid bodies that the feature affects

## Remarks

This property is valid only if:
- IMirrorPatternFeatureData::GeometryPattern is true, and
- IMirrorPatternFeatureData::FeatureScope is not swFeatureScope_e.swFeatureScope_AllBodies.

You cannot edit this property to null or Nothing after the feature is created with feature scope bodies. If you try, IFeature::ModifyDefinition returns true but this property does not change.

For more information, see the Mirror Feature PropertyManager topic in the SOLIDWORKS Design user-interface help.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IMirrorPatternFeatureData.GetFeatureScopeBodiesCount`
- `IMirrorPatternFeatureData.IGetFeatureScopeBodies`
- `IMirrorPatternFeatureData.ISetFeatureScopeBodies`
- `IMirrorPatternFeatureData.FeatureScope`
