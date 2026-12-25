---
type: property
interface: ILinearPatternFeatureData
member: InstancesToVary
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.InstancesToVary

Gets or sets whether to vary the spacing of pattern instances in this linear pattern feature.

## Signature

```csharp
System.Boolean InstancesToVary {get; set;}
```

## Return Value

True to vary the spacing of pattern instances, false to not

## Remarks

This property is valid only when editing the linear pattern feature. You cannot set this property during creation of the feature.

To vary instances in a linear pattern feature:
1. Call IFeature::GetDefinition.
2. Call ILinearPatternFeatureData::AccessSelections.
3. Set this property to true.
4. Call IFeature::ModifyDefinition.
5. Call ILinearPatternFeatureData::AccessSelections.
6. Call ILinearPatternFeatureData::GetInstanceToVaryOptions.
7. Modify IInstanceToVaryOptions properties.
8. Call ILinearPatternFeatureData::SetInstanceToVaryOptions.
9. Call IFeature::ModifyDefinition.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [IInstanceToVaryOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IInstanceToVaryOptions.html)
