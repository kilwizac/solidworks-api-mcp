---
type: property
interface: IWeldmentTrimExtendFeatureData
member: CornerType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# IWeldmentTrimExtendFeatureData.CornerType

Gets or sets the corner type.

## Signature

```csharp
System.Int32 CornerType {get; set;}
```

## Return Value

Type of corner as defined in swSolidworksWeldmentEndCondOptions_e (see Remarks)

## Remarks

You must set the bodies to trim and the trimming boundary when changing the corner type.

Valid values for type are:
- swEndConditionButt1
- swEndConditionButt2
- swEndConditionMiter
- swEndConditionTrim

These values are not valid for type:
- swEndConditionNone
- swEndConditionUseDefault

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [IWeldmentTrimExtendFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldmentTrimExtendFeatureData.html)

## See Also

- `IWeldmentTrimExtendFeatureData.BodiesToBeTrimmed`
- `IWeldmentTrimExtendFeatureData.ISetBodiesToBeTrimmed`
- `IWeldmentTrimExtendFeatureData.IGetBodiesToBeTrimmed`
- `IWeldmentTrimExtendFeatureData.GetTrimmingBoundary`
- `IWeldmentTrimExtendFeatureData.IGetTrimmingBoundary`
- `IWeldmentTrimExtendFeatureData.ISetTrimmingBoundary`
- `IWeldmentTrimExtendFeatureData.SetTrimmingBoundary`
