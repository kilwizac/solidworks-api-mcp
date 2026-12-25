---
type: method
interface: IBaseFlangeFeatureData
member: Initialize
returns: void
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IBaseFlangeFeatureData.Initialize

Initializes a newly created sheet metal base flange feature with the specified data.

## Signature

```csharp
void Initialize(System.Boolean UseMaterialSheetMetalParameters, System.Boolean OverrideDefaultBendAllowance, System.Object CustomBendAllowance, System.Boolean OverrideDefaultBendRelief, System.Int32 ReliefType, System.Boolean UseReliefRatio, System.Double ReliefRatio, System.Double ReliefWidth, System.Double ReliefDepth)
```

## Parameters

- `UseMaterialSheetMetalParameters` (System.Boolean): True to use the sheet metal properties of the applied material, false to not
- `OverrideDefaultBendAllowance` (System.Boolean): True to override the default bend allowance, false to not
- `CustomBendAllowance` (System.Object): ICustomBendAllowance; valid only if OverrideDefaultBendAllowance is true
- `OverrideDefaultBendRelief` (System.Boolean): True to override the default bend relief, false to not
- `ReliefType` (System.Int32): Relief type as defined in swSheetMetalReliefTypes_e; valid only if OverrideDefaultBendRelief is true
- `UseReliefRatio` (System.Boolean): True to use ReliefRatio, false to use ReliefWidth and ReliefDepth; valid only if OverrideDefaultBendRelief is true
- `ReliefRatio` (System.Double): Relief ratio; valid only if UseReliefRatio is true
- `ReliefWidth` (System.Double): Relief width (numerator of relief ratio); valid only if UseReliefRatio is false
- `ReliefDepth` (System.Double): Relief depth (denominator of relief ratio); valid only if UseReliefRatio is false

## Remarks

After you call this method to initialize the base flange feature, you cannot change any of the properties associated with this method's parameters. After initialization you can get, but not set, the following using this interface:
- Whether to use default bend allowance
- Whether to use default bend relief
- Whether to use material sheet metal parameters
- Whether to use relief ratio
- Custom bend allowance
- Relief depth
- Relief ratio
- Relief type
- Relief width

You can, however, change any properties associated with the parent sheet metal after calling this method. For example:
- ISheetMetalFeatureData::SetCustomBendAllowance
- ISheetMetalFeatureData::SetOverrideDefaultParameter2
- ISheetMetalFeatureData::AutoReliefType
- ISheetMetalFeatureData::ReliefRatio
- ISheetMetalFeatureData::UseMaterialSheetMetalParameters

See the Examples.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBaseFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBaseFlangeFeatureData.html)

## See Also

- `IBaseFlangeFeatureData.GetCustomBendAllowance`
- `IBaseFlangeFeatureData.ReliefDepth`
- `IBaseFlangeFeatureData.ReliefRatio`
- `IBaseFlangeFeatureData.ReliefType`
- `IBaseFlangeFeatureData.ReliefWidth`
- `IBaseFlangeFeatureData.UseDefaultBendAllowance`
- `IBaseFlangeFeatureData.UseDefaultBendRelief`
- `IBaseFlangeFeatureData.UseMaterialSheetMetalParameters`
- `IBaseFlangeFeatureData.UseReliefRatio`
