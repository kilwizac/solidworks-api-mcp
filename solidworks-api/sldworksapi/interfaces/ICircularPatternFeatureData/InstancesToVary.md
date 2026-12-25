---
type: property
interface: ICircularPatternFeatureData
member: InstancesToVary
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ICircularPatternFeatureData.InstancesToVary

Gets or sets whether to vary the spacing of pattern instances in this circular pattern feature.

## Signature

```csharp
System.Boolean InstancesToVary {get; set;}
```

## Return Value

True to vary the spacing of pattern instances, false to not

## Remarks

This property is valid only when editing the circular pattern feature. You cannot set this property during creation of the feature.

To vary instances in a circular pattern feature:
1. Call IFeature::GetDefinition.
2. Call ICircularPatternFeatureData::AccessSelections.
3. Set this property to true.
4. Call IFeature::ModifyDefinition.
5. Call ICircularPatternFeatureData::AccessSelections.
6. Call ICircularPatternFeatureData::GetInstanceToVaryOptions.
7. Modify IInstanceToVaryOptions properties.
8. Call ICircularPatternFeatureData::SetInstanceToVaryOptions.
9. Call IFeature::ModifyDefinition.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
