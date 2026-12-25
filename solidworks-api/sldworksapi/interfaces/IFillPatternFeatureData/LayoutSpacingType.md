---
type: property
interface: IFillPatternFeatureData
member: LayoutSpacingType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.LayoutSpacingType

Gets or sets the type of spacing between the instances in the layout of this fill pattern feature.

## Signature

```csharp
System.Int32 LayoutSpacingType {get; set;}
```

## Return Value

Pattern layout spacing type as defined in swPatternLayoutSpacingType_e

## Remarks

| If this property is set to... | Then also set... |
|---|---|
| swPatternLayoutSpacingType_e.swPatternLayoutInstances | IFillPatternFeatureData::NoOfInstances; IFillPatternFeatureData::InstanceSpacing is not valid |
| swPatternLayoutSpacingType_e.swPatternLayoutTargetSpacing | IFillPatternFeatureData::InstanceSpacing; IFillPatternFeatureData::NoOfInstances is not valid |

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)

## See Also

- `IFillPatternFeatureData.PatternLayoutType`
