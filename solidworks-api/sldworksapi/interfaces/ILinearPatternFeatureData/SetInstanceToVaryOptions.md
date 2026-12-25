---
type: method
interface: ILinearPatternFeatureData
member: SetInstanceToVaryOptions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ILinearPatternFeatureData.SetInstanceToVaryOptions

Sets the options for varying the spacing of pattern instances in this circular pattern feature.

## Signature

```csharp
System.Boolean SetInstanceToVaryOptions(System.Object InstancesToVaryObj)
```

## Parameters

- `InstancesToVaryObj` (System.Object): IInstanceToVaryOptions

## Return Value

True if options successfully set, false if not

## Remarks

This method is valid only if ILinearPatternFeatureData::InstancesToVary is true.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [IInstanceToVaryOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IInstanceToVaryOptions.html)

## See Also

- `ILinearPatternFeatureData.GetInstanceToVaryOptions`
